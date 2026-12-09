
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.db import transaction
import datetime

from .models import Book,Student,IssueRecord
from .serializers import BookSerializer,StudentSerializer,IssueRecordSerializer



# Display all books and add a new book
@api_view(['GET', 'POST'])
def book_list(request):

    if request.method == 'GET':
        books = Book.objects.all()
        serializer = BookSerializer(books, many=True)
        return Response(serializer.data)

    elif request.method == 'POST':
        serializer = BookSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )



# Display, update and delete a single book
@api_view(['GET', 'PUT', 'DELETE'])
def book_detail(request, pk):

    try:
        book = Book.objects.get(pk=pk)

    except Book.DoesNotExist:
        return Response(
            {"error": "Book not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    if request.method == 'GET':
        serializer = BookSerializer(book)
        return Response(serializer.data)

    elif request.method == 'PUT':
        serializer = BookSerializer(book, data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    elif request.method == 'DELETE':
        book.delete()

        return Response(
            {"message": "Book deleted successfully"},
            status=status.HTTP_200_OK
        )


# Display all students and add a new student
@api_view(['GET', 'POST'])
def student_list(request):

    if request.method == 'GET':
        students = Student.objects.all()
        serializer = StudentSerializer(students, many=True)
        return Response(serializer.data)

    elif request.method == 'POST':
        serializer = StudentSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

# Display, update and delete a single student
@api_view(['GET', 'PUT', 'DELETE'])
def student_detail(request, pk):
    try:
        student = Student.objects.get(pk=pk)
    except Student.DoesNotExist:
        return Response(
            {"error": "Student not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    if request.method == 'GET':
        serializer = StudentSerializer(student)
        return Response(serializer.data)

    elif request.method == 'PUT':
        serializer = StudentSerializer(student, data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    elif request.method == 'DELETE':
        student.delete()
        return Response(
            {"message": "Student deleted successfully"},
            status=status.HTTP_200_OK
        )


    # Issue a book to a student
@api_view(['POST'])
def issue_book(request):

    student_id = request.data.get('student')
    book_id = request.data.get('book')

    try:
        with transaction.atomic():

            student = Student.objects.get(id=student_id)
            book = Book.objects.select_for_update().get(id=book_id)

            if book.available_quantity <= 0:
                return Response(
                    {"error": "Book is not available"},
                    status=status.HTTP_400_BAD_REQUEST
                )

            issue_record = IssueRecord.objects.create(
                student=student,
                book=book
            )

            book.available_quantity -= 1
            book.save()

            serializer = IssueRecordSerializer(issue_record)

            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

    except Student.DoesNotExist:
        return Response(
            {"error": "Student not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    except Book.DoesNotExist:
        return Response(
            {"error": "Book not found"},
            status=status.HTTP_404_NOT_FOUND
        )


# Return a book
@api_view(['POST'])
def return_book(request):

    issue_id = request.data.get('issue_id')

    try:
        with transaction.atomic():

            issue_record = IssueRecord.objects.select_for_update().get(
                id=issue_id
            )

            if issue_record.status == "Returned":
                return Response(
                    {"error": "Book already returned"},
                    status=status.HTTP_400_BAD_REQUEST
                )

            book = Book.objects.select_for_update().get(
                id=issue_record.book.id
            )

            issue_record.status = "Returned"
            issue_record.return_date = datetime.date.today()
            issue_record.save()

            book.available_quantity += 1
            book.save()

            serializer = IssueRecordSerializer(issue_record)

            return Response(serializer.data, status=status.HTTP_200_OK)

    except IssueRecord.DoesNotExist:
        return Response(
            {"error": "Issue record not found"},
            status=status.HTTP_404_NOT_FOUND
        )


# Display all issue records
@api_view(['GET'])
def issue_list(request):

    issues = IssueRecord.objects.all().order_by('-id')

    serializer = IssueRecordSerializer(issues, many=True)

    return Response(serializer.data)

from rest_framework import generics, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated, IsAdminUser
from rest_framework.response import Response

from django.db import transaction
import datetime

from .models import Book, Student, IssueRecord
from .serializers import (
    BookSerializer,
    StudentSerializer,
    IssueRecordSerializer,
    RegisterSerializer
)


# ---------------- REGISTER ----------------

class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]


# ---------------- BOOKS ----------------

@api_view(['GET', 'POST'])
@permission_classes([AllowAny])
def book_list(request):

    is_admin = (
        request.user.is_authenticated and request.user.is_staff
    )

    if request.method == 'GET':

        if is_admin:
            books = Book.objects.all().order_by("id")
        else:
            books = Book.objects.filter(
                is_active=True
            ).order_by("id")

        serializer = BookSerializer(books, many=True)
        return Response(serializer.data)

    if not is_admin:
        return Response(
            {"error": "Only administrators can add books"},
            status=status.HTTP_403_FORBIDDEN
        )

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


@api_view(['GET', 'PUT', 'DELETE'])
@permission_classes([AllowAny])
def book_detail(request, pk):

    try:
        book = Book.objects.get(pk=pk)
    except Book.DoesNotExist:
        return Response(
            {"error": "Book not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    is_admin = (
        request.user.is_authenticated and request.user.is_staff
    )

    # Hide archived books from normal users
    if not book.is_active and not is_admin:
        return Response(
            {"error": "Book not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    if request.method == 'GET':
        serializer = BookSerializer(book)
        return Response(serializer.data)

    if not is_admin:
        return Response(
            {"error": "Only administrators can modify books"},
            status=status.HTTP_403_FORBIDDEN
        )

    if request.method == 'PUT':

        serializer = BookSerializer(book, data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    if request.method == 'DELETE':

        # Archive instead of permanently deleting
        book.is_active = False
        book.save(update_fields=['is_active'])

        return Response(
            {"message": "Book archived successfully"},
            status=status.HTTP_200_OK
        )


# ---------------- STUDENTS (ADMIN ONLY) ----------------

@api_view(['GET', 'POST'])
@permission_classes([IsAdminUser])
def student_list(request):

    if request.method == 'GET':
        students = Student.objects.all()
        serializer = StudentSerializer(students, many=True)
        return Response(serializer.data)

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


@api_view(['GET', 'PUT', 'DELETE'])
@permission_classes([IsAdminUser])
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

    if request.method == 'PUT':

        serializer = StudentSerializer(student, data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    if request.method == 'DELETE':
        student.delete()
        return Response(
            {"message": "Student deleted successfully"},
            status=status.HTTP_200_OK
        )


# ---------------- ISSUE BOOK ----------------

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def issue_book(request):

    book_id = request.data.get('book')
    student_id = request.data.get('student')

    try:
        with transaction.atomic():

            book = Book.objects.select_for_update().get(id=book_id)

            if not book.is_active:
                return Response(
                    {"error": "This book is no longer available"},
                    status=status.HTTP_400_BAD_REQUEST
                )

            if book.available_quantity <= 0:
                return Response(
                    {"error": "Book is not available"},
                    status=status.HTTP_400_BAD_REQUEST
                )

            student = None

            if student_id:
                student = Student.objects.get(id=student_id)

            issue_record = IssueRecord.objects.create(
                book=book,
                student=student,
                user=request.user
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


# ---------------- RETURN BOOK ----------------

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def return_book(request):

    issue_id = request.data.get('issue_id')

    try:
        with transaction.atomic():

            issue_record = IssueRecord.objects.select_for_update().get(
                id=issue_id
            )

            if (
                not request.user.is_staff
                and issue_record.user_id != request.user.id
            ):
                return Response(
                    {"error": "You cannot return another user's book"},
                    status=status.HTTP_403_FORBIDDEN
                )

            if issue_record.status == "Returned":
                return Response(
                    {"error": "Book already returned"},
                    status=status.HTTP_400_BAD_REQUEST
                )

            book = Book.objects.select_for_update().get(
                id=issue_record.book_id
            )

            issue_record.status = "Returned"
            issue_record.return_date = datetime.date.today()
            issue_record.save()

            book.available_quantity += 1
            book.save()

            serializer = IssueRecordSerializer(issue_record)

            return Response(
                serializer.data,
                status=status.HTTP_200_OK
            )

    except IssueRecord.DoesNotExist:
        return Response(
            {"error": "Issue record not found"},
            status=status.HTTP_404_NOT_FOUND
        )


# ---------------- BORROWING HISTORY ----------------

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def issue_list(request):

    if request.user.is_staff:
        issues = IssueRecord.objects.all().order_by('-id')
    else:
        issues = IssueRecord.objects.filter(
            user=request.user
        ).order_by('-id')

    serializer = IssueRecordSerializer(issues, many=True)

    return Response(serializer.data)


# ---------------- USER PROFILE ----------------

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def user_profile(request):

    return Response({
        "id": request.user.id,
        "username": request.user.username,
        "email": request.user.email,
        "is_admin": request.user.is_staff,
    })


# ---------------- BULK BOOK IMPORT ----------------

@api_view(['POST'])
@permission_classes([IsAdminUser])
def bulk_import_books(request):

    books_data = request.data

    if not isinstance(books_data, list):
        return Response(
            {"error": "Please provide a list of books."},
            status=status.HTTP_400_BAD_REQUEST
        )

    created_books = []
    skipped_books = []
    errors = []

    for index, book_data in enumerate(books_data):

        if not isinstance(book_data, dict):
            errors.append({
                "row": index + 1,
                "error": "Each book must be a JSON object."
            })
            continue

        title = book_data.get("title", "").strip()

        if not title:
            errors.append({
                "row": index + 1,
                "error": "Book title is required."
            })
            continue

        if Book.objects.filter(title__iexact=title).exists():
            skipped_books.append(title)
            continue

        quantity = book_data.get("quantity", 1)

        serializer = BookSerializer(data={
            "title": title,
            "author": book_data.get("author", ""),
            "category": book_data.get("category", ""),
            "quantity": quantity,
            "available_quantity": quantity,
        })

        if serializer.is_valid():

            serializer.save()
            created_books.append(title)

        else:
            errors.append({
                "row": index + 1,
                "title": title,
                "errors": serializer.errors
            })

    return Response({
        "message": "Bulk import completed.",
        "created_count": len(created_books),
        "skipped_count": len(skipped_books),
        "error_count": len(errors),
        "created_books": created_books,
        "skipped_books": skipped_books,
        "errors": errors
    }, status=status.HTTP_201_CREATED)

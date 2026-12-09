
from rest_framework import serializers
from .models import Book, Student, IssueRecord


class BookSerializer(serializers.ModelSerializer):

    class Meta:
        model = Book
        fields = '__all__'


class StudentSerializer(serializers.ModelSerializer):

    class Meta:
        model = Student
        fields = '__all__'

class IssueRecordSerializer(serializers.ModelSerializer):

    student_name = serializers.CharField(
        source='student.name',
        read_only=True
    )

    book_title = serializers.CharField(
        source='book.title',
        read_only=True
    )

    class Meta:
        model = IssueRecord
        fields = [
            'id',
            'student',
            'student_name',
            'book',
            'book_title',
            'issue_date',
            'return_date',
            'status'
        ]

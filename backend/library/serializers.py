
from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from rest_framework.exceptions import AuthenticationFailed

from django.contrib.auth.models import User
from django.contrib.auth import authenticate
from django.utils.text import slugify
from django.db import transaction

from .models import Book, Student, IssueRecord


# ---------------- BOOK SERIALIZER ----------------

class BookSerializer(serializers.ModelSerializer):
    class Meta:
        model = Book
        fields = '__all__'


# ---------------- STUDENT SERIALIZER ----------------

class StudentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Student
        fields = '__all__'


# ---------------- ISSUE RECORD SERIALIZER ----------------

class IssueRecordSerializer(serializers.ModelSerializer):
    student_name = serializers.CharField(
        source='student.name',
        read_only=True,
        allow_null=True
    )

    book_title = serializers.CharField(
        source='book.title',
        read_only=True
    )

    username = serializers.CharField(
        source='user.username',
        read_only=True,
        allow_null=True
    )

    class Meta:
        model = IssueRecord
        fields = [
            'id',
            'student',
            'student_name',
            'user',
            'username',
            'book',
            'book_title',
            'issue_date',
            'return_date',
            'status'
        ]


# ---------------- REGISTER SERIALIZER ----------------

class RegisterSerializer(serializers.ModelSerializer):
    full_name = serializers.CharField(
        max_length=100,
        write_only=True
    )

    phone = serializers.CharField(
        max_length=15,
        write_only=True
    )

    password = serializers.CharField(
        write_only=True,
        min_length=8
    )

    username = serializers.CharField(read_only=True)

    class Meta:
        model = User
        fields = [
            "id",
            "username",
            "full_name",
            "email",
            "phone",
            "password"
        ]

    def validate_email(self, value):
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError(
                "An account with this email already exists."
            )

        if Student.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError(
                "A student with this email already exists."
            )

        return value

    def create(self, validated_data):
        with transaction.atomic():
            full_name = validated_data.pop("full_name").strip()
            phone = validated_data.pop("phone")

            base_username = slugify(full_name).replace("-", "")
            base_username = base_username[:140] or "user"

            username = base_username
            counter = 1

            while User.objects.filter(username__iexact=username).exists():
                username = f"{base_username}{counter}"
                counter += 1

            user = User.objects.create_user(
                username=username,
                email=validated_data["email"],
                password=validated_data["password"]
            )

            Student.objects.create(
                name=full_name,
                email=user.email,
                phone=phone
            )

        return user


# ---------------- EMAIL LOGIN SERIALIZER ----------------

class EmailTokenObtainPairSerializer(TokenObtainPairSerializer):

    username_field = User.EMAIL_FIELD

    def validate(self, attrs):
        email = attrs.get("email")
        password = attrs.get("password")

        user = User.objects.filter(
            email__iexact=email
        ).first()

        if not user:
            raise AuthenticationFailed(
                "Invalid email address or password."
            )

        authenticated_user = authenticate(
            request=self.context.get("request"),
            username=user.username,
            password=password
        )

        if authenticated_user is None:
            raise AuthenticationFailed(
                "Invalid email address or password."
            )

        if not authenticated_user.is_active:
            raise AuthenticationFailed(
                "This account is inactive."
            )

        refresh = self.get_token(authenticated_user)

        return {
            "refresh": str(refresh),
            "access": str(refresh.access_token),
        }


from django.urls import path
from . import views

from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

from .serializers import EmailTokenObtainPairSerializer


class EmailTokenObtainPairView(TokenObtainPairView):
    serializer_class = EmailTokenObtainPairSerializer


urlpatterns = [
    # Authentication
    path('register/', views.RegisterView.as_view(), name='register'),
    path('login/', EmailTokenObtainPairView.as_view(), name='login'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),

    # Books
    path('books/', views.book_list, name='book_list'),
    path('books/bulk-import/', views.bulk_import_books, name='bulk_import_books'),
    path('books/<int:pk>/', views.book_detail, name='book_detail'),

    # Students
    path('students/', views.student_list, name='student_list'),
    path('students/<int:pk>/', views.student_detail, name='student_detail'),

    # Issue and Return
    path('issue/', views.issue_book, name='issue_book'),
    path('return/', views.return_book, name='return_book'),
    path('issues/', views.issue_list, name='issue_list'),
    path('profile/', views.user_profile, name='user_profile'),
]

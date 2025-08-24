from django.urls import path
from .views import (
    post_list_create,
    post_detail,
    add_comment,
    toggle_like,
    register_user,
    activate_user,  
    MyTokenObtainPairView
)
from rest_framework_simplejwt.views import TokenRefreshView, TokenVerifyView

urlpatterns = [
    # Post CRUD
    path('posts/', post_list_create, name='post-list-create'),
    path('posts/<int:pk>/', post_detail, name='post-detail'),

    # Comments & Likes
    path('comments/', add_comment, name='add-comment'),
    path('posts/<int:post_id>/like/', toggle_like, name='toggle-like'),

    # Authentication & User
    path('register/', register_user, name='register'),
    path('activate/<int:uid>/<str:token>/', activate_user, name='activate'),

    # JWT Auth
    path('login/', MyTokenObtainPairView.as_view(), name='token_obtain_pair'),  # Get access + refresh tokens
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),  # Refresh access token
    path('token/verify/', TokenVerifyView.as_view(), name='token_verify'),     # Verify access token
]

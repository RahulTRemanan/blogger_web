from django.contrib.auth.tokens import default_token_generator
from django.core.mail import send_mail
from django.urls import reverse

def send_activation_email(user,request):
    token = default_token_generator.make_token(user)
    uid = user.pk
    activation_link = f"http://localhost:8000/activate/{uid}/{token}/"

    send_mail(
        subject='Activate Your Blog Account',
        message=f'Hi {user.username}, click to activate your account: {activation_link}',
        from_email='rahulremanan246@gmail.com',
        recipient_list=[user.email],
        fail_silently=False
    )
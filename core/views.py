from django.shortcuts import render
from django.http import JsonResponse
from django.core.mail import send_mail
from django.conf import settings
from .models import Response

def home(request):
    name = request.GET.get('name', 'Someone Special ❤️')
    return render(request, 'index.html', {'name': name})

def save_response(request):
    if request.method == "POST":
        name = request.POST.get("name")
        answer = request.POST.get("answer")

        Response.objects.create(name=name, answer=answer)

        if answer == "Yes":
            send_mail(
                subject="Someone said YES 💖",
                message=f"{name} accepted your Valentine proposal!",
                from_email=settings.EMAIL_HOST_USER,
                recipient_list=[settings.EMAIL_HOST_USER],
                fail_silently=True,
            )

        return JsonResponse({"status": "success"})
    
def enter(request):
    return render(request, 'enter.html')
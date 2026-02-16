from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.contrib.auth.models import User
from .models import Survey, Response as SurveyResponse
from .serializers import SurveySerializer, SurveyCreateSerializer, ResponseSerializer

class SurveyViewSet(viewsets.ModelViewSet):
    queryset = Survey.objects.all()
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    
    def get_serializer_class(self):
        if self.action in ['create', 'update', 'partial_update']:
            return SurveyCreateSerializer
        return SurveySerializer
    
    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)
    
    @action(detail=True, methods=['post'])
    def submit_response(self, request, pk=None):
        survey = self.get_object()
        serializer = ResponseSerializer(data=request.data)
        
        if serializer.is_valid():
            serializer.save(survey=survey, user=request.user if request.user.is_authenticated else None)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    @action(detail=True, methods=['get'])
    def results(self, request, pk=None):
        survey = self.get_object()
        responses = survey.responses.all()
        
        total_responses = responses.count()
        
        return Response({
            'total_responses': total_responses,
            'survey': SurveySerializer(survey).data
        })
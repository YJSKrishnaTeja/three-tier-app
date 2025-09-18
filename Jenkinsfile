pipeline {
    agent any

    environment {
        DOCKERHUB_CREDENTIALS = 'dockerhub-creds' // Jenkins credential ID
        DOCKERHUB_USERNAME = 'yjskrishnateja'
        FRONTEND_IMAGE = "${DOCKERHUB_USERNAME}/three-tier-frontend:latest"
        BACKEND_IMAGE  = "${DOCKERHUB_USERNAME}/three-tier-backend:latest"
        KUBE_NAMESPACE = "three-tier"
    }

    stages {

        stage('Checkout Code') {
            steps {
                git branch: 'main', url: 'https://github.com/YJSKrishnaTeja/three-tier-app.git'
            }
        }

        stage('Build Docker Images') {
            steps {
                script {
                    sh 'docker build -t $FRONTEND_IMAGE ./Application-Code/frontend'
                    sh 'docker build -t $BACKEND_IMAGE ./Application-Code/backend'
                }
            }
        }

        stage('Push to Docker Hub') {
            steps {
                withCredentials([usernamePassword(credentialsId: DOCKERHUB_CREDENTIALS, 
                                                  passwordVariable: 'DOCKER_PASSWORD', 
                                                  usernameVariable: 'DOCKER_USERNAME')]) {
                    sh 'echo $DOCKER_PASSWORD | docker login -u $DOCKER_USERNAME --password-stdin'
                    sh 'docker push $FRONTEND_IMAGE'
                    sh 'docker push $BACKEND_IMAGE'
                }
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                script {
                    // Apply frontend/backend deployments
                    sh "kubectl set image deployment/frontend frontend=$FRONTEND_IMAGE -n $KUBE_NAMESPACE"
                    sh "kubectl set image deployment/api api=$BACKEND_IMAGE -n $KUBE_NAMESPACE"
                }
            }
        }

    }

    post {
        always {
            echo 'Pipeline finished!'
        }
        success {
            echo 'Deployment succeeded!'
        }
        failure {
            echo 'Deployment failed!'
        }
    }
}

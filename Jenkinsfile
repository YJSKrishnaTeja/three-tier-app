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
                    // Create namespace if it doesn't exist
                    sh "kubectl get namespace $KUBE_NAMESPACE || kubectl create namespace $KUBE_NAMESPACE"

                    // Apply frontend deployment & service
                    sh """
                    kubectl apply -f - <<EOF
                    apiVersion: apps/v1
                    kind: Deployment
                    metadata:
                      name: frontend
                      namespace: $KUBE_NAMESPACE
                    spec:
                      replicas: 2
                      selector:
                        matchLabels:
                          app: frontend
                      template:
                        metadata:
                          labels:
                            app: frontend
                        spec:
                          containers:
                          - name: frontend
                            image: $FRONTEND_IMAGE
                            ports:
                            - containerPort: 80
                    ---
                    apiVersion: v1
                    kind: Service
                    metadata:
                      name: frontend
                      namespace: $KUBE_NAMESPACE
                    spec:
                      selector:
                        app: frontend
                      ports:
                      - protocol: TCP
                        port: 80
                        targetPort: 80
                      type: LoadBalancer
                    EOF
                    """

                    // Apply backend deployment & service
                    sh """
                    kubectl apply -f - <<EOF
                    apiVersion: apps/v1
                    kind: Deployment
                    metadata:
                      name: api
                      namespace: $KUBE_NAMESPACE
                    spec:
                      replicas: 2
                      selector:
                        matchLabels:
                          app: api
                      template:
                        metadata:
                          labels:
                            app: api
                        spec:
                          containers:
                          - name: api
                            image: $BACKEND_IMAGE
                            ports:
                            - containerPort: 5000
                    ---
                    apiVersion: v1
                    kind: Service
                    metadata:
                      name: api
                      namespace: $KUBE_NAMESPACE
                    spec:
                      selector:
                        app: api
                      ports:
                      - protocol: TCP
                        port: 5000
                        targetPort: 5000
                      type: ClusterIP
                    EOF
                    """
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

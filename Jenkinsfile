pipeline {
    agent any

    environment {
        DOCKER_IMAGE = "eniskryeziu/express-api:latest"
        GIT_REPO = "https://github.com/eniskryeziu/Jenkins.git"
        GIT_BRANCH = "main"
    }    

    stages {
        stage('Clone Repository') {
            steps {
                echo 'Po klonohet repository nga GitHub... ⏳'
                git branch: "${env.GIT_BRANCH}", url: "${env.GIT_REPO}"
                echo 'Repository u klonua me sukses! ✅'
            }
        }

        stage('Build Docker Image') {
            steps {
                echo 'Po ndertohet Docker image... ⏳'
                bat 'docker build -t %DOCKER_IMAGE% .'
                echo 'Docker image u ndertua me sukses! ✅'
            }
        }

        stage('Login to Docker Hub') {
            steps {
                echo 'Po behet login në Docker Hub... ⏳'
                withCredentials([usernamePassword(credentialsId: 'eniskryeziu-dockerhub', usernameVariable: 'DOCKER_USER', passwordVariable: 'DOCKER_PASS')]) {
                    bat 'docker login -u "%DOCKER_USER%" -p "%DOCKER_PASS%"'
                }
                echo 'Login në Docker Hub u krye me sukses! ✅'
            }
        }

        stage('Push Docker Image') {
            steps {
                echo 'Po ngarkohet imazhi në Docker Hub... ⏳'
                bat 'docker push %DOCKER_IMAGE%'
                echo 'Docker image u ngarkua në Docker Hub me sukses! ✅'
            }
        }
    }

    post {
        always {
            bat 'docker logout'
        }

        success {
            echo "Pipeline përfundoi me sukses! 🎉"
        }

        failure {
            echo "Pipeline dështoi ❌"
        }

    }
}
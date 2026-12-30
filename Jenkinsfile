pipeline {
  agent any
  options { disableConcurrentBuilds() }
  stages {
    stage('Checkout') {
      steps {
        checkout([$class: 'GitSCM', branches: [[name: '*/main']], userRemoteConfigs: [[url: 'https://github.com/fazilashoukatcloudops-tech/VeloraMotors.git']]])
      }
    }
    stage('Test catalog-api') {
      steps { dir('apps/catalog-api') { sh 'npm ci && npm test' } }
    }
    stage('Test booking-api') {
      steps { dir('apps/booking-api') { sh 'npm ci && npm test' } }
    }
    stage('Build web') {
      steps { dir('apps/web') { sh 'npm ci && npm run build' } }
    }
    stage('Docker build') {
      steps {
        sh 'docker build -t velora-catalog-api:ci apps/catalog-api'
        sh 'docker build -t velora-booking-api:ci apps/booking-api'
        sh 'docker build -t velora-web:ci apps/web'
      }
    }
    stage('Trivy scan') {
      steps {
        sh 'trivy image --exit-code 0 --severity CRITICAL --ignore-unfixed velora-catalog-api:ci'
        sh 'trivy image --exit-code 0 --severity CRITICAL --ignore-unfixed velora-booking-api:ci'
        sh 'trivy image --exit-code 0 --severity CRITICAL --ignore-unfixed velora-web:ci'
      }
    }
    stage('Deploy + smoke test') {
      steps {
        sh 'docker compose up -d --build'
        sh 'sleep 15'
        sh 'curl -sf http://localhost:3001/health'
        sh 'curl -sf http://localhost:3002/health'
        sh 'curl -sf http://localhost:3000 -o /dev/null'
      }
    }
  }
  post {
    always { sh 'docker compose ps || true' }
    success { echo 'Jenkins pipeline passed' }
    failure { echo 'Jenkins pipeline failed' }
  }
}

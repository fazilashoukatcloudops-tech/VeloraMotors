output "ec2_public_ip" {
  value = aws_instance.velora.public_ip
}

output "ec2_ssh_command" {
  value = "ssh -i <your-key.pem> ec2-user@${aws_instance.velora.public_ip}"
}

output "app_url" {
  value = "http://${aws_instance.velora.public_ip}:3000"
}

output "s3_images_bucket" {
  value = aws_s3_bucket.images.bucket
}

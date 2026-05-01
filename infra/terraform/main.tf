terraform {
  required_providers {
    yandex = {
      source  = "yandex-cloud/yandex"
      version = "~> 0.115"
    }
  }
  required_version = ">= 1.7"

  # Store state in Yandex Object Storage
  backend "s3" {
    endpoint = "https://storage.yandexcloud.net"
    bucket   = "tc-vympel-tfstate"
    region   = "ru-central1"
    key      = "terraform.tfstate"

    skip_region_validation      = true
    skip_credentials_validation = true
  }
}

provider "yandex" {
  zone      = var.zone
  folder_id = var.folder_id
}

variable "folder_id" { type = string }
variable "zone" { type = string; default = "ru-central1-a" }
variable "ssh_pub_key" { type = string }
variable "registry_id" { type = string }
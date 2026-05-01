resource "yandex_compute_instance" "app" {
  name        = "tc-vympel-prod"
  platform_id = "standard-v3"
  zone        = var.zone

  resources {
    cores         = 2
    memory        = 4
    core_fraction = 100
  }

  boot_disk {
    initialize_params {
      image_id = "fd8kdq6d0p8sij7h5qe3" # Ubuntu 24.04 LTS
      size     = 30
      type     = "network-ssd"
    }
  }

  network_interface {
    subnet_id = yandex_vpc_subnet.main.id
    nat       = true
  }

  metadata = {
    user-data = templatefile("${path.module}/cloud-init.yaml.tpl", {
      ssh_pub_key = var.ssh_pub_key
      registry_id = var.registry_id
    })
  }

  lifecycle { prevent_destroy = true }
}

resource "yandex_vpc_network" "main" {
  name = "tc-vympel-network"
}

resource "yandex_vpc_subnet" "main" {
  name           = "tc-vympel-subnet"
  zone           = var.zone
  network_id     = yandex_vpc_network.main.id
  v4_cidr_blocks = ["10.10.0.0/24"]
}

output "vm_external_ip" {
  value = yandex_compute_instance.app.network_interface[0].nat_ip_address
}
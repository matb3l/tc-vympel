resource "yandex_mdb_postgresql_cluster" "main" {
  name        = "tc-vympel-pg"
  environment = "PRODUCTION"
  network_id  = yandex_vpc_network.main.id

  config {
    version = 16
    resources {
      resource_preset_id = "s2.micro"
      disk_type_id       = "network-ssd"
      disk_size          = 50
    }

    backup_window_start { hours = 2; minutes = 0 }
    backup_retain_period_days = 7

    postgresql_config = { "max_connections" = "100" }
  }

  maintenance_window { type = "WEEKLY"; day = "SUN"; hour = 2 }

  host {
    zone      = var.zone
    subnet_id = yandex_vpc_subnet.main.id
  }

  lifecycle { prevent_destroy = true }
}

resource "yandex_mdb_postgresql_database" "app" {
  cluster_id = yandex_mdb_postgresql_cluster.main.id
  name       = "tcvympel"
  owner      = yandex_mdb_postgresql_user.app.name
}

resource "yandex_mdb_postgresql_user" "app" {
  cluster_id = yandex_mdb_postgresql_cluster.main.id
  name       = "tcvympel"
  password   = var.db_password
}

variable "db_password" {
  type      = string
  sensitive = true
}

output "pg_host" {
  value = yandex_mdb_postgresql_cluster.main.host[0].fqdn
}
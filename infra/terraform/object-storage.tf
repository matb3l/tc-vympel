resource "yandex_storage_bucket" "media" {
  bucket = "tc-vympel-media"
  acl    = "private"

  cors_rule {
    allowed_headers = ["*"]
    allowed_methods = ["GET", "PUT", "POST", "DELETE"]
    allowed_origins = ["https://www.tcvympel.ru"]
    max_age_seconds = 3600
  }

  versioning { enabled = false }

  lifecycle_rule {
    id      = "expire-tmp"
    enabled = true
    prefix  = "tmp/"
    expiration { days = 1 }
  }

  lifecycle { prevent_destroy = true }
}

resource "yandex_cdn_resource" "media" {
  cname  = "cdn.tcvympel.ru"
  active = true

  origin_group_id = yandex_cdn_origin_group.media.id

  options {
    browser_cache_settings = 604800 # 7 days
    edge_cache_settings    = 604800
    gzip_on                = true
  }
}

resource "yandex_cdn_origin_group" "media" {
  name     = "tc-vympel-media-origin"
  use_next = true

  origin {
    source = "${yandex_storage_bucket.media.bucket}.storage.yandexcloud.net"
  }
}
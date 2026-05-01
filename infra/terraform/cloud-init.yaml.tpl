#cloud-config
users:
  - name: deploy
    groups: docker
    sudo: ALL=(ALL) NOPASSWD:ALL
    shell: /bin/bash
    ssh_authorized_keys:
      - ${ssh_pub_key}

packages:
  - apt-transport-https
  - ca-certificates
  - curl
  - gnupg

runcmd:
  # Docker
  - curl -fsSL https://download.docker.com/linux/ubuntu/gpg | gpg --dearmor -o /usr/share/keyrings/docker.gpg
  - echo "deb [arch=amd64 signed-by=/usr/share/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu noble stable" > /etc/apt/sources.list.d/docker.list
  - apt-get update -y
  - apt-get install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin

  # Yandex Cloud CLI (для docker login в Container Registry)
  - curl -sSL https://storage.yandexcloud.net/yandexcloud-yc/install.sh | bash -s -- -a

  # Авторизация в Container Registry через сервисный аккаунт
  - /root/yandex-cloud/bin/yc config set service-account-key /srv/tc-vympel/sa-key.json
  - /root/yandex-cloud/bin/yc container registry configure-docker

  # Структура проекта
  - mkdir -p /srv/tc-vympel
  - chown deploy:deploy /srv/tc-vympel

  # Caddy (TLS reverse proxy)
  - curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | gpg --dearmor -o /usr/share/keyrings/caddy.gpg
  - curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' | tee /etc/apt/sources.list.d/caddy-stable.list
  - apt-get update -y
  - apt-get install -y caddy

write_files:
  - path: /etc/caddy/Caddyfile
    content: |
      www.tcvympel.ru {
        reverse_proxy localhost:3000
        encode gzip zstd
        header {
          Strict-Transport-Security "max-age=31536000; includeSubDomains"
          X-Content-Type-Options nosniff
          X-Frame-Options DENY
          Referrer-Policy strict-origin-when-cross-origin
        }
      }
      tcvympel.ru {
        redir https://www.tcvympel.ru{uri} permanent
      }

#!/bin/bash
pushd "$(dirname "$0")"
sed 's|https://127\.0\.0\.1:[0-9]\+|https://kubernetes.default.svc|' ~/.kube/config > kube_config.txt
base64 kube_config.txt | tr -d '\n' > kube_config_base64.txt
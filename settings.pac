function FindProxyForURL(url, host) {
    if (shExpMatch(host, "*.jetbrains.ai") ||
        shExpMatch(host, "*.intellij.net") ||
        shExpMatch(host, "*.jetbrains.com") ||
        shExpMatch(host, "*.restricted-domain.com")) {
        return "SOCKS5 127.0.0.1:11111";
    }
    // Route everything else directly
    return "DIRECT";
}

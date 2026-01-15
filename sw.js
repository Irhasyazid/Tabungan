self.addEventListener("fetch", e => {
    e.respondWith(
        caches.open("tabungan-v1").then(cache =>
            cache.match(e.request).then(res => res || fetch(e.request))
        )
    );
});

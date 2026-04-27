package main

import (
	"log"
	"net/http"
	"os"
	"time"

	"github.com/ShashwatDadhich/code/services/go-server/internal/server"
)

func main() {
	addr := envOrDefault("PORT", "8080")
	srv := &http.Server{
		Addr:              ":" + addr,
		Handler:           server.NewMux(),
		ReadHeaderTimeout:  5 * time.Second,
		IdleTimeout:        30 * time.Second,
	}

	log.Printf("go server listening on :%s", addr)
	log.Fatal(srv.ListenAndServe())
}

func envOrDefault(key, fallback string) string {
	if value := os.Getenv(key); value != "" {
		return value
	}

	return fallback
}
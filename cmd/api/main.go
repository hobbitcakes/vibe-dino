package main

import (
	"context"
	"fmt"
	"log"
	"net/http"
	"os"

	"github.com/go-chi/chi/v5"
	"github.com/go-chi/chi/v5/middleware"
	"github.com/go-chi/cors"
	"github.com/hobbitcakes/vibe-dino/internal/handler"
	"github.com/hobbitcakes/vibe-dino/internal/repository"
	"github.com/hobbitcakes/vibe-dino/internal/service"
	"github.com/jackc/pgx/v5/pgxpool"
)

func main() {
	dbURL := os.Getenv("DATABASE_URL")
	if dbURL == "" {
		dbURL = "postgres://dino_user:dino_password@localhost:5432/dino_db"
	}

	dbPool, err := pgxpool.New(context.Background(), dbURL)
	if err != nil {
		log.Fatalf("Unable to connect to database: %v\n", err)
	}
	defer dbPool.Close()

	// Create table if not exists
	_, err = dbPool.Exec(context.Background(), `
		CREATE TABLE IF NOT EXISTS dinosaurs (
			id UUID PRIMARY KEY,
			name TEXT NOT NULL,
			species TEXT NOT NULL,
			age INT NOT NULL,
			description TEXT
		)
	`)
	if err != nil {
		log.Fatalf("Unable to create table: %v\n", err)
	}

	repo := repository.NewPostgresRepository(dbPool)
	svc := service.NewDinosaurService(repo)
	h := handler.NewDinosaurHandler(svc)

	r := chi.NewRouter()
	r.Use(middleware.Logger)
	r.Use(middleware.Recoverer)
	r.Use(cors.Handler(cors.Options{
		AllowedOrigins:   []string{"https://*", "http://*"},
		AllowedMethods:   []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowedHeaders:   []string{"Accept", "Authorization", "Content-Type", "X-CSRF-Token"},
		ExposedHeaders:   []string{"Link"},
		AllowCredentials: true,
		MaxAge:           300,
	}))

	h.RegisterRoutes(r)

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	fmt.Printf("Server starting on port %s...\n", port)
	if err := http.ListenAndServe(":"+port, r); err != nil {
		log.Fatalf("Server failed to start: %v", err)
	}
}

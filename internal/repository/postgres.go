package repository

import (
	"context"
	"fmt"

	"github.com/hobbitcakes/vibe-dino/internal/domain"
	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
)

type PostgresRepository struct {
	db *pgxpool.Pool
}

func NewPostgresRepository(db *pgxpool.Pool) *PostgresRepository {
	return &PostgresRepository{db: db}
}

func (r *PostgresRepository) Create(ctx context.Context, dino *domain.Dinosaur) error {
	query := `INSERT INTO dinosaurs (id, name, species, age, description) VALUES ($1, $2, $3, $4, $5)`
	_, err := r.db.Exec(ctx, query, dino.ID, dino.Name, dino.Species, dino.Age, dino.Description)
	if err != nil {
		return fmt.Errorf("failed to create dinosaur: %w", err)
	}
	return nil
}

func (r *PostgresRepository) GetByID(ctx context.Context, id string) (*domain.Dinosaur, error) {
	query := `SELECT id, name, species, age, description FROM dinosaurs WHERE id = $1`
	row := r.db.QueryRow(ctx, query, id)

	var dino domain.Dinosaur
	err := row.Scan(&dino.ID, &dino.Name, &dino.Species, &dino.Age, &dino.Description)
	if err != nil {
		if err == pgx.ErrNoRows {
			return nil, fmt.Errorf("dinosaur not found")
		}
		return nil, fmt.Errorf("failed to get dinosaur: %w", err)
	}
	return &dino, nil
}

func (r *PostgresRepository) GetAll(ctx context.Context) ([]*domain.Dinosaur, error) {
	query := `SELECT id, name, species, age, description FROM dinosaurs`
	rows, err := r.db.Query(ctx, query)
	if err != nil {
		return nil, fmt.Errorf("failed to list dinosaurs: %w", err)
	}
	defer rows.Close()

	dinos := []*domain.Dinosaur{}
	for rows.Next() {
		var dino domain.Dinosaur
		if err := rows.Scan(&dino.ID, &dino.Name, &dino.Species, &dino.Age, &dino.Description); err != nil {
			return nil, fmt.Errorf("failed to scan dinosaur: %w", err)
		}
		dinos = append(dinos, &dino)
	}
	return dinos, nil
}

func (r *PostgresRepository) Update(ctx context.Context, dino *domain.Dinosaur) error {
	query := `UPDATE dinosaurs SET name=$1, species=$2, age=$3, description=$4 WHERE id=$5`
	_, err := r.db.Exec(ctx, query, dino.Name, dino.Species, dino.Age, dino.Description, dino.ID)
	if err != nil {
		return fmt.Errorf("failed to update dinosaur: %w", err)
	}
	return nil
}

func (r *PostgresRepository) Delete(ctx context.Context, id string) error {
	query := `DELETE FROM dinosaurs WHERE id = $1`
	_, err := r.db.Exec(ctx, query, id)
	if err != nil {
		return fmt.Errorf("failed to delete dinosaur: %w", err)
	}
	return nil
}

func (r *PostgresRepository) BulkCreate(ctx context.Context, dinos []*domain.Dinosaur) error {
	tx, err := r.db.Begin(ctx)
	if err != nil {
		return fmt.Errorf("failed to start transaction: %w", err)
	}
	defer tx.Rollback(ctx)

	query := `INSERT INTO dinosaurs (id, name, species, age, description) VALUES ($1, $2, $3, $4, $5)`
	for _, dino := range dinos {
		_, err := tx.Exec(ctx, query, dino.ID, dino.Name, dino.Species, dino.Age, dino.Description)
		if err != nil {
			return fmt.Errorf("failed to insert dinosaur %s: %w", dino.Name, err)
		}
	}

	if err := tx.Commit(ctx); err != nil {
		return fmt.Errorf("failed to commit transaction: %w", err)
	}
	return nil
}

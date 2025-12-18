package domain

import "context"

// Dinosaur represents a dinosaur entity.
type Dinosaur struct {
	ID          string `json:"id"`
	Name        string `json:"name"`
	Species     string `json:"species"`
	Age         int    `json:"age"`
	Description string `json:"description"`
}

// Repository defines the interface for dinosaur persistence.
type Repository interface {
	Create(ctx context.Context, dino *Dinosaur) error
	GetByID(ctx context.Context, id string) (*Dinosaur, error)
	GetAll(ctx context.Context) ([]*Dinosaur, error)
	Update(ctx context.Context, dino *Dinosaur) error
	Delete(ctx context.Context, id string) error
	BulkCreate(ctx context.Context, dinos []*Dinosaur) error
}

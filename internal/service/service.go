package service

import (
	"context"
	"errors"
	"math/rand"
	"time"

	"github.com/google/uuid"
	"github.com/hobbitcakes/vibe-dino/internal/domain"
)

type DinosaurService struct {
	repo domain.Repository
}

func NewDinosaurService(repo domain.Repository) *DinosaurService {
	return &DinosaurService{repo: repo}
}

func (s *DinosaurService) CreateDinosaur(ctx context.Context, name, species, description string, age int) (*domain.Dinosaur, error) {
	if name == "" || species == "" {
		return nil, errors.New("name and species are required")
	}

	dino := &domain.Dinosaur{
		ID:          uuid.New().String(),
		Name:        name,
		Species:     species,
		Age:         age,
		Description: description,
	}

	if err := s.repo.Create(ctx, dino); err != nil {
		return nil, err
	}
	return dino, nil
}

func (s *DinosaurService) GetDinosaur(ctx context.Context, id string) (*domain.Dinosaur, error) {
	return s.repo.GetByID(ctx, id)
}

func (s *DinosaurService) ListDinosaurs(ctx context.Context) ([]*domain.Dinosaur, error) {
	return s.repo.GetAll(ctx)
}

func (s *DinosaurService) UpdateDinosaur(ctx context.Context, id, name, species, description string, age int) (*domain.Dinosaur, error) {
	dino, err := s.repo.GetByID(ctx, id)
	if err != nil {
		return nil, err
	}
	if dino == nil {
		return nil, errors.New("dinosaur not found")
	}

	dino.Name = name
	dino.Species = species
	dino.Age = age
	dino.Description = description

	if err := s.repo.Update(ctx, dino); err != nil {
		return nil, err
	}
	return dino, nil
}

func (s *DinosaurService) DeleteDinosaur(ctx context.Context, id string) error {
	return s.repo.Delete(ctx, id)
}

func (s *DinosaurService) GenerateDinosaur(ctx context.Context) (*domain.Dinosaur, error) {
	names := []string{"Rexy", "Blue", "Indy", "Spike", "Littlefoot", "Sharpie", "Tops", "Ducky", "Petrie", "Chomper", "Grumpy", "Thunder", "Shadow", "Goldie", "Rusty"}
	species := []string{"Tyrannosaurus Rex", "Velociraptor", "Triceratops", "Stegosaurus", "Brachiosaurus", "Pterodactyl", "Ankylosaurus", "Parasaurolophus", "Spinosaurus", "Dilophosaurus"}
	descriptions := []string{
		"A formidable predator with a powerful bite.",
		"Known for its remarkable intelligence and speed.",
		"Features three distinct horns and a large bony frill.",
		"Famous for the double row of kite-shaped plates along its back.",
		"One of the tallest and most massive dinosaurs known.",
		"A master of the skies with a keen eye for prey.",
		"Protected by heavy armor and a club-like tail.",
		"Recognizable by the long, tube-like crest on its head.",
		"The largest of all known carnivorous dinosaurs.",
		"Characterized by the distinctive dual crests on its skull.",
	}

	r := rand.New(rand.NewSource(time.Now().UnixNano()))

	dino := &domain.Dinosaur{
		ID:          uuid.New().String(),
		Name:        names[r.Intn(len(names))],
		Species:     species[r.Intn(len(species))],
		Age:         r.Intn(100) + 1,
		Description: descriptions[r.Intn(len(descriptions))],
	}

	if err := s.repo.Create(ctx, dino); err != nil {
		return nil, err
	}
	return dino, nil
}

func (s *DinosaurService) BulkCreateDinosaurs(ctx context.Context, reqs []struct {
	Name        string
	Species     string
	Age         int
	Description string
}) ([]*domain.Dinosaur, error) {
	dinos := make([]*domain.Dinosaur, 0, len(reqs))
	for _, req := range reqs {
		dino := &domain.Dinosaur{
			ID:          uuid.New().String(),
			Name:        req.Name,
			Species:     req.Species,
			Age:         req.Age,
			Description: req.Description,
		}
		dinos = append(dinos, dino)
	}

	if err := s.repo.BulkCreate(ctx, dinos); err != nil {
		return nil, err
	}
	return dinos, nil
}

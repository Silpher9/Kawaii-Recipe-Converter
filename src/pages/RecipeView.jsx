import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';

const RecipeView = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const recipe = state?.recipe;

    if (!recipe) {
        return (
            <div style={{ padding: '2rem', textAlign: 'center' }}>
                <h2>No recipe found! 😢</h2>
                <Button onClick={() => navigate('/create')}>Go Back</Button>
            </div>
        );
    }

    return (
        <div style={{ padding: '2rem' }}>
            <Button variant="secondary" onClick={() => navigate('/create')} style={{ marginBottom: '1rem' }}>
                ← New Recipe
            </Button>
            <h1>{recipe.title}</h1>
            <pre style={{ background: '#fff', padding: '1rem', borderRadius: '12px' }}>
                {JSON.stringify(recipe, null, 2)}
            </pre>
        </div>
    );
};

export default RecipeView;

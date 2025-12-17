import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import Input from '../components/common/Input';
import { generateRecipe } from '../services/recipeService';

const CreateRecipe = () => {
    const [prompt, setPrompt] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleCreate = async () => {
        if (!prompt) return;

        setLoading(true);
        try {
            const recipe = await generateRecipe(prompt);
            // Navigate to recipe view with state (for now just console log or basic nav)
            // In real app, we might store in context or similar, passing via state for simplicity
            console.log("Recipe generated:", recipe);
            navigate('/recipe', { state: { recipe } });
        } catch (error) {
            console.error("Failed to generate", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="create-container" style={{ padding: '2rem', maxWidth: '600px', margin: '0 auto' }}>
            <Button variant="secondary" onClick={() => navigate('/')} style={{ marginBottom: '1rem' }}>
                ← Back
            </Button>

            <Card>
                <h2>What are we making? 🥘</h2>
                <p style={{ marginBottom: '1.5rem' }}>Describe your ingredients or dish!</p>

                <div style={{ marginBottom: '2rem' }}>
                    <Input
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="e.g., Fluffy pancakes with strawberries..."
                    />
                </div>

                <Button onClick={handleCreate} disabled={loading} style={{ width: '100%' }}>
                    {loading ? 'Cooking Magic... ✨' : 'Generate Recipe! 🪄'}
                </Button>
            </Card>
        </div>
    );
};

export default CreateRecipe;

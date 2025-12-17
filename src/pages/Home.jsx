import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import Card from '../components/common/Card';

const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="home-container" style={{ padding: '2rem', textAlign: 'center' }}>
            <header style={{ marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '3.5rem', textShadow: '2px 2px 0px #fff' }}>Kawaii Kitchen</h1>
                <p style={{ fontSize: '1.2rem', opacity: 0.8 }}>Turn ingredients into cute recipes! ✨</p>
            </header>

            <Card className="home-card">
                {/* Placeholder for mascot image in future */}
                <div style={{ fontSize: '5rem', marginBottom: '1rem' }}>👩‍🍳🧁</div>
                <h2>Ready to cook?</h2>
                <p style={{ marginBottom: '2rem' }}>Create adorable recipes for your tablet!</p>

                <Button onClick={() => navigate('/create')}>
                    Start Cooking! ➜
                </Button>
            </Card>
        </div>
    );
};

export default Home;

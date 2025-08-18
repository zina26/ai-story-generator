'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Typewriter from '@/components/typewriter';

// Story configuration options
const genreOptions = [
  { value: 'fantasy', label: '🧙‍♂️ Fantasy' },
  { value: 'sci-fi', label: '🚀 Sci-Fi' },
  { value: 'mystery', label: '🕵️ Mystery' },
  { value: 'romance', label: '💕 Romance' },
  { value: 'horror', label: '👻 Horror' },
  { value: 'children', label: '🐻 Children' },
  { value: 'custom', label: '✨ Custom' }
];

const lengthOptions = [
  { value: 'short', label: 'Short (~800 words)' },
  { value: 'medium', label: 'Medium (~2000 words)' },
  { value: 'long', label: 'Long (~5000 words)' }
];

const toneOptions = [
  { value: 'whimsical', label: 'Whimsical' },
  { value: 'dark', label: 'Dark' },
  { value: 'emotional', label: 'Emotional' },
  { value: 'adventurous', label: 'Adventurous' },
  { value: 'peaceful', label: 'Peaceful' }
];

const povOptions = [
  { value: 'first', label: 'First Person' },
  { value: 'third-limited', label: 'Third Person Limited' },
  { value: 'third-omniscient', label: 'Third Person Omniscient' }
];

const ageOptions = [
  { value: 'kids-6-8', label: 'Kids (6-8 years)' },
  { value: 'kids-9-12', label: 'Kids (9-12 years)' },
  { value: 'teen', label: 'Teen' },
  { value: 'adult', label: 'Adult' }
];

interface StorySettings {
  genre: string;
  prompt: string;
  length: string;
  tone: string;
  pov: string;
  readingAge: string;
  themes: string;
}

const StoryGenerator: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [settings, setSettings] = useState<StorySettings>({
    genre: 'fantasy',
    prompt: '',
    length: 'short',
    tone: 'whimsical',
    pov: 'third-limited',
    readingAge: 'adult',
    themes: ''
  });
  const [outline, setOutline] = useState('');
  const [story, setStory] = useState('');

  // Handle form submission
  const handleGenerate = async () => {
    setLoading(true);
    // Using mock data for now, will integrate real AI service later
    try {
      if (currentStep === 1) {
        // Generate outline
        await simulateAI();
        setOutline(`# Story Outline

## Title: "${settings.prompt || 'The Mysterious Adventure'}"

## Main Characters
- **Protagonist**: A brave young explorer
- **Supporting**: A wise guide and loyal companion

## Plot Structure
1. **Beginning**: The hero discovers a mysterious clue
2. **Development**: Embarks on a challenging adventure
3. **Climax**: Faces the greatest test and choice
4. **Resolution**: Growth and discovery, story concludes

## Themes
Exploration, courage, friendship, and personal growth`);
        setCurrentStep(2);
      } else if (currentStep === 2) {
        // Generate story
        await simulateAI();
        setStory(`# ${settings.prompt || 'The Mysterious Adventure'}

Deep in an ancient forest filled with magic, young explorer Erin discovered a mysterious map. The map marked the location of a legendary treasure, said to contain a magic crystal that could grant any wish.

Erin decided to embark on this adventure. She packed her backpack, gathered essential equipment, and set off toward the unknown destination.

Along the way, she encountered various strange creatures and challenges. There were talking wise old trees that guided her path, mischievous sprites that tried to hinder her progress, and mysterious magical mazes waiting to be solved.

After three days and nights of arduous journey, Erin finally reached the location marked on the map. It was a mysterious cave surrounded by rainbow light.

In the deepest part of the cave, Erin found the legendary magic crystal. But when she touched the crystal, she realized that the real treasure wasn't the magical power, but the experiences and growth from the journey itself.

Erin smiled and left the crystal where it was, returning home with a wealth of experience and wisdom. From then on, she became the most respected guide in the village, helping others find their own inner treasures.`);
        setCurrentStep(3);
      }
    } finally {
      setLoading(false);
    }
  };

  // Simulate AI response time
  const simulateAI = () => {
    return new Promise(resolve => setTimeout(resolve, 2000));
  };

  // Reset to first step
  const resetGenerator = () => {
    setCurrentStep(1);
    setOutline('');
    setStory('');
  };

  // Copy to clipboard
  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      alert('Copied to clipboard!');
    } catch (err) {
      console.error('Copy failed:', err);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Step Indicator */}
      <div className="flex items-center justify-center space-x-8 mb-8">
        {[1, 2, 3].map((step) => (
          <div
            key={step}
            className={`flex items-center space-x-2 ${
              currentStep >= step ? 'text-primary' : 'text-muted'
            }`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                currentStep >= step
                  ? 'bg-primary text-white'
                  : 'bg-secondary text-muted'
              }`}
            >
              {step}
            </div>
            <span className="text-sm font-medium">
              {step === 1 && 'Settings'}
              {step === 2 && 'Outline'}
              {step === 3 && 'Complete Story'}
            </span>
          </div>
        ))}
      </div>

      {/* Step 1: Story Settings */}
      {currentStep === 1 && (
        <Card>
          <CardHeader>
            <CardTitle>🎯 Story Settings</CardTitle>
            <CardDescription>
              Configure your story parameters and let AI create a unique story for you
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Select
                label="Story Genre"
                options={genreOptions}
                value={settings.genre}
                onChange={(e) => setSettings({...settings, genre: e.target.value})}
              />
              <Select
                label="Story Length"
                options={lengthOptions}
                value={settings.length}
                onChange={(e) => setSettings({...settings, length: e.target.value})}
              />
              <Select
                label="Tone & Style"
                options={toneOptions}
                value={settings.tone}
                onChange={(e) => setSettings({...settings, tone: e.target.value})}
              />
              <Select
                label="Point of View"
                options={povOptions}
                value={settings.pov}
                onChange={(e) => setSettings({...settings, pov: e.target.value})}
              />
              <Select
                label="Reading Age"
                options={ageOptions}
                value={settings.readingAge}
                onChange={(e) => setSettings({...settings, readingAge: e.target.value})}
              />
            </div>
            
            <Input
              label="Story Prompt (Optional)"
              placeholder="e.g., A story about courage and friendship..."
              value={settings.prompt}
              onChange={(e) => setSettings({...settings, prompt: e.target.value})}
            />
            
            <Textarea
              label="Themes & Elements (Optional)"
              placeholder="Describe themes, characters, or plot elements you'd like to include..."
              value={settings.themes}
              onChange={(e) => setSettings({...settings, themes: e.target.value})}
              rows={3}
            />
            
            <Button
              onClick={handleGenerate}
              loading={loading}
              className="w-full"
              size="lg"
            >
              {loading ? 'Generating outline...' : '🚀 Generate Story Outline'}
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Outline Review */}
      {currentStep === 2 && (
        <Card>
          <CardHeader>
            <CardTitle>📋 Story Outline</CardTitle>
            <CardDescription>
              Review the generated story outline. Continue to generate the full story when satisfied
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-secondary/50 rounded-lg p-6">
              <pre className="whitespace-pre-wrap text-sm font-mono">{outline}</pre>
            </div>
            
            <div className="flex space-x-4">
              <Button
                onClick={handleGenerate}
                loading={loading}
                className="flex-1"
                size="lg"
              >
                {loading ? 'Generating story...' : '✨ Generate Full Story'}
              </Button>
              <Button
                onClick={resetGenerator}
                variant="outline"
                size="lg"
              >
                🔄 Start Over
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3: Complete Story */}
      {currentStep === 3 && (
        <Card>
          <CardHeader>
            <CardTitle>📖 Your Story</CardTitle>
            <CardDescription>
              Story generation complete! You can copy, edit, or export your creation
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-background border rounded-lg p-6 max-h-96 overflow-y-auto">
              <div className="prose max-w-none">
                <Typewriter 
                  text={story}
                  speed={30}
                  className="text-foreground"
                />
              </div>
            </div>
            
            <div className="flex flex-wrap gap-4">
              <Button
                onClick={() => copyToClipboard(story)}
                variant="primary"
                size="lg"
              >
                📋 Copy Story
              </Button>
              <Button
                onClick={resetGenerator}
                variant="outline"
                size="lg"
              >
                🔄 Create New Story
              </Button>
              <Button
                variant="secondary"
                size="lg"
                disabled
              >
                📄 Export Document (Coming Soon)
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default StoryGenerator;

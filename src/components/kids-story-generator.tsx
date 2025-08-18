'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Typewriter from '@/components/typewriter';

// Kids-friendly options
const heroOptions = [
  { value: 'child', label: '👧👦 A brave kid (like me!)' },
  { value: 'bunny', label: '🐰 A friendly bunny' },
  { value: 'puppy', label: '🐶 A playful puppy' },
  { value: 'kitten', label: '🐱 A curious kitten' },
  { value: 'bear', label: '🐻 A gentle teddy bear' },
  { value: 'bird', label: '🐦 A singing bird' },
  { value: 'mouse', label: '🐭 A clever mouse' },
  { value: 'dragon', label: '🐲 A friendly dragon' },
];

const moralOptions = [
  { value: 'friendship', label: '🤝 Friendship & Kindness' },
  { value: 'sharing', label: '🎁 Sharing is Caring' },
  { value: 'honesty', label: '💫 Being Honest' },
  { value: 'courage', label: '💪 Being Brave' },
  { value: 'helping', label: '🤲 Helping Others' },
  { value: 'perseverance', label: '🌟 Never Give Up' },
  { value: 'respect', label: '🙏 Treating Everyone Nicely' },
  { value: 'gratitude', label: '💖 Being Thankful' },
];

const settingOptions = [
  { value: 'forest', label: '🌲 Magical Forest' },
  { value: 'garden', label: '🌻 Beautiful Garden' },
  { value: 'playground', label: '🎠 Fun Playground' },
  { value: 'school', label: '🏫 Happy School' },
  { value: 'home', label: '🏠 Cozy Home' },
  { value: 'park', label: '🌳 Sunny Park' },
  { value: 'beach', label: '🏖️ Sandy Beach' },
  { value: 'castle', label: '🏰 Fairytale Castle' },
];

interface KidsStoryState {
  heroName: string;
  heroType: string;
  moralLesson: string;
  setting: string;
  specialDetail: string;
  story: string;
  isGenerating: boolean;
  showStory: boolean;
}

const KidsStoryGenerator: React.FC = () => {
  const [state, setState] = useState<KidsStoryState>({
    heroName: '',
    heroType: 'child',
    moralLesson: 'friendship',
    setting: 'forest',
    specialDetail: '',
    story: '',
    isGenerating: false,
    showStory: false,
  });

  const simulateKidsStory = async (): Promise<string> => {
    // Simulate AI generation delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const heroName = state.heroName || 'Alex';
    const stories = {
      friendship: `Once upon a time, there was a ${state.heroType === 'child' ? 'wonderful child' : getAnimalName(state.heroType)} named ${heroName} who lived in a ${getSettingName(state.setting)}.

${heroName} was playing alone one sunny day when they noticed a small ${state.heroType === 'child' ? 'bunny' : 'mouse'} sitting sadly by a tree. The little ${state.heroType === 'child' ? 'bunny' : 'mouse'} looked very lonely.

"Hi there," said ${heroName} kindly. "Why do you look so sad?"

"I'm new here," replied the little creature. "I don't have any friends to play with."

${heroName}'s heart felt warm with kindness. "Would you like to be my friend? We could ${state.specialDetail ? state.specialDetail : 'explore this magical place together'}!"

The little creature's eyes lit up with joy. "Really? That would be wonderful!"

From that day on, ${heroName} and their new friend had the most amazing adventures together. They learned that being kind and making friends makes everyone happier.

And ${heroName} learned that the best way to feel good is to help others feel good too.

The End. 🌟`,
      
      sharing: `In a ${getSettingName(state.setting)}, there lived a generous ${state.heroType === 'child' ? 'child' : getAnimalName(state.heroType)} named ${heroName}. ${heroName} had a special ${state.specialDetail || 'magical toy'} that made everyone smile.

One day, ${heroName} was playing when three friends came by. They all looked at the wonderful ${state.specialDetail || 'toy'} with wonder.

"Wow, ${heroName}! That looks amazing!" they said.

${heroName} could see how much their friends wanted to play too. At first, ${heroName} felt nervous about sharing their special ${state.specialDetail || 'toy'}. But then they remembered what their parents had taught them about sharing.

"Would you all like to play with it together?" asked ${heroName} with a big smile.

The friends cheered with joy! They spent the whole afternoon taking turns and playing together. Everyone had so much fun, and ${heroName} realized something wonderful: sharing made the ${state.specialDetail || 'toy'} even more magical!

That evening, ${heroName} felt happier than ever. They learned that sharing with friends doesn't take away from your happiness - it makes it bigger!

The End. 🎁`,

      courage: `${heroName} the brave ${state.heroType === 'child' ? 'kid' : getAnimalName(state.heroType)} lived near a ${getSettingName(state.setting)}. ${heroName} loved adventures, but there was one place they had never explored: the ${state.specialDetail || 'mysterious hill'} at the edge of town.

One day, ${heroName}'s friend got lost near the ${state.specialDetail || 'hill'}. All the other ${state.heroType === 'child' ? 'children' : 'animals'} were too scared to help.

${heroName} felt scared too, but they knew their friend needed help. Taking a deep breath, ${heroName} said, "Being scared is okay, but I won't let fear stop me from helping my friend."

Step by step, ${heroName} ventured toward the ${state.specialDetail || 'hill'}. It wasn't as scary as it looked! Soon, they heard their friend calling for help.

"${heroName}! I'm so glad you came!" cried their friend.

Together, they found their way back safely. All the other friends cheered for ${heroName}'s bravery.

That night, ${heroName} learned that being brave doesn't mean not being scared. It means doing the right thing even when you are scared.

The End. 💪`,
    };
    
    return stories[state.moralLesson as keyof typeof stories] || stories.friendship;
  };

  const getAnimalName = (type: string): string => {
    const animalNames: { [key: string]: string } = {
      'bunny': 'bunny rabbit',
      'puppy': 'happy puppy',
      'kitten': 'fluffy kitten',
      'bear': 'teddy bear',
      'bird': 'colorful bird',
      'mouse': 'clever mouse',
      'dragon': 'friendly dragon',
    };
    return animalNames[type] || 'friendly creature';
  };

  const getSettingName = (setting: string): string => {
    const settingNames: { [key: string]: string } = {
      'forest': 'magical forest full of tall trees',
      'garden': 'beautiful garden with colorful flowers',
      'playground': 'fun playground with swings and slides',
      'school': 'wonderful school with friendly teachers',
      'home': 'cozy home filled with love',
      'park': 'sunny park with green grass',
      'beach': 'sandy beach with gentle waves',
      'castle': 'enchanted castle with sparkly towers',
    };
    return settingNames[setting] || 'magical place';
  };

  const handleGenerate = async () => {
    setState(prev => ({ ...prev, isGenerating: true, showStory: false }));
    
    try {
      const generatedStory = await simulateKidsStory();
      setState(prev => ({
        ...prev,
        story: generatedStory,
        isGenerating: false,
        showStory: true,
      }));
    } catch (error) {
      setState(prev => ({
        ...prev,
        isGenerating: false,
        story: "Oops! Something went wrong. Let's try again! 😊",
        showStory: true,
      }));
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(state.story);
    // Could add a toast notification here
  };

  const downloadPDF = () => {
    // This would implement PDF generation
    alert("PDF download coming soon! For now, you can copy and paste the story. 📄✨");
  };

  return (
    <div id="generator" className="max-w-4xl mx-auto space-y-8">
      {/* Generation Form */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Input Panel */}
        <Card className="border-2 border-purple-300 bg-white/90">
          <CardHeader className="text-center bg-gradient-to-r from-purple-100 to-blue-100">
            <CardTitle className="text-2xl text-purple-800">📝 Story Magic Maker</CardTitle>
            <CardDescription className="text-purple-600">
              Fill in the blanks to create your special story!
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 p-8">
            {/* Hero Name */}
            <div>
              <label className="block text-lg font-medium text-purple-800 mb-3">
                🌟 What's the hero's name?
              </label>
              <Input
                placeholder="Enter a name (or leave empty for 'Alex')"
                value={state.heroName}
                onChange={(e) => setState(prev => ({ ...prev, heroName: e.target.value }))}
                className="text-lg p-4 border-2 border-purple-200 rounded-xl"
              />
            </div>

            {/* Hero Type */}
            <div>
              <label className="block text-lg font-medium text-purple-800 mb-3">
                👑 Who is the hero?
              </label>
              <Select
                options={heroOptions}
                value={state.heroType}
                onChange={(e) => setState(prev => ({ ...prev, heroType: e.target.value }))}
                className="text-lg"
              />
            </div>

            {/* Moral Lesson */}
            <div>
              <label className="block text-lg font-medium text-purple-800 mb-3">
                💫 What lesson should the story teach?
              </label>
              <Select
                options={moralOptions}
                value={state.moralLesson}
                onChange={(e) => setState(prev => ({ ...prev, moralLesson: e.target.value }))}
                className="text-lg"
              />
            </div>

            {/* Setting */}
            <div>
              <label className="block text-lg font-medium text-purple-800 mb-3">
                🏞️ Where does the adventure happen?
              </label>
              <Select
                options={settingOptions}
                value={state.setting}
                onChange={(e) => setState(prev => ({ ...prev, setting: e.target.value }))}
                className="text-lg"
              />
            </div>

            {/* Special Detail */}
            <div>
              <label className="block text-lg font-medium text-purple-800 mb-3">
                ✨ Add something special! (optional)
              </label>
              <Input
                placeholder="Like: rainbow bridge, magic wand, favorite toy..."
                value={state.specialDetail}
                onChange={(e) => setState(prev => ({ ...prev, specialDetail: e.target.value }))}
                className="text-lg p-4 border-2 border-purple-200 rounded-xl"
              />
            </div>

            {/* Generate Button */}
            <Button
              onClick={handleGenerate}
              loading={state.isGenerating}
              className="w-full text-xl py-6 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 rounded-xl shadow-lg"
              size="lg"
            >
              {state.isGenerating ? '🪄 Creating Your Story...' : '🎉 Generate Safe Story!'}
            </Button>
          </CardContent>
        </Card>

        {/* Output Panel */}
        <Card className="border-2 border-blue-300 bg-white/90">
          <CardHeader className="text-center bg-gradient-to-r from-blue-100 to-purple-100">
            <CardTitle className="text-2xl text-blue-800">📖 Your Magic Story</CardTitle>
            <CardDescription className="text-blue-600">
              {state.showStory ? 'Your personalized story is ready!' : 'Your story will appear here like magic!'}
            </CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            {state.showStory && state.story ? (
              <div className="space-y-6">
                <div className="bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-orange-200 rounded-xl p-6 max-h-96 overflow-y-auto">
                  <Typewriter
                    text={state.story}
                    speed={30}
                    className="text-gray-800 text-left"
                  />
                </div>

                <div className="flex flex-wrap gap-3">
                  <Button
                    onClick={copyToClipboard}
                    variant="primary"
                    size="md"
                    className="bg-green-600 hover:bg-green-700"
                  >
                    📋 Copy Story
                  </Button>
                  <Button
                    onClick={downloadPDF}
                    variant="secondary"
                    size="md"
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    📄 Download PDF
                  </Button>
                  <Button
                    onClick={() => setState(prev => ({ ...prev, showStory: false, story: '' }))}
                    variant="outline"
                    size="md"
                  >
                    ✨ Create Another Story
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-96 border-2 border-dashed border-blue-300 rounded-xl bg-gradient-to-br from-blue-50 to-purple-50">
                <div className="text-center text-blue-600">
                  <div className="text-6xl mb-4">🎪✨📚</div>
                  <p className="text-xl font-medium mb-2">Ready for Story Magic?</p>
                  <p className="text-lg">Fill out the form and click the magic button!</p>
                  <div className="mt-4 text-4xl">🌟</div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick Start Examples */}
      <Card className="bg-gradient-to-r from-yellow-50 to-pink-50 border-2 border-yellow-300">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl text-yellow-800">💡 Quick Ideas to Get Started!</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div 
              className="p-4 bg-white/80 rounded-xl border border-yellow-200 cursor-pointer hover:bg-yellow-100 transition-colors"
              onClick={() => setState(prev => ({
                ...prev,
                heroName: 'Luna',
                heroType: 'bunny',
                moralLesson: 'friendship',
                setting: 'garden',
                specialDetail: 'magic carrot'
              }))}
            >
              <div className="text-3xl mb-2">🐰🌻</div>
              <h3 className="font-semibold text-purple-800">Luna's Garden Adventure</h3>
              <p className="text-sm text-gray-600">A bunny learns about friendship</p>
            </div>
            
            <div 
              className="p-4 bg-white/80 rounded-xl border border-yellow-200 cursor-pointer hover:bg-yellow-100 transition-colors"
              onClick={() => setState(prev => ({
                ...prev,
                heroName: 'Sam',
                heroType: 'child',
                moralLesson: 'courage',
                setting: 'school',
                specialDetail: 'superhero cape'
              }))}
            >
              <div className="text-3xl mb-2">👦🦸‍♂️</div>
              <h3 className="font-semibold text-purple-800">Sam's Brave Day</h3>
              <p className="text-sm text-gray-600">A child learns to be brave</p>
            </div>
            
            <div 
              className="p-4 bg-white/80 rounded-xl border border-yellow-200 cursor-pointer hover:bg-yellow-100 transition-colors"
              onClick={() => setState(prev => ({
                ...prev,
                heroName: 'Sparkle',
                heroType: 'dragon',
                moralLesson: 'sharing',
                setting: 'castle',
                specialDetail: 'treasure chest'
              }))}
            >
              <div className="text-3xl mb-2">🐲💎</div>
              <h3 className="font-semibold text-purple-800">Sparkle's Treasure</h3>
              <p className="text-sm text-gray-600">A dragon learns about sharing</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default KidsStoryGenerator;

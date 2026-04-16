import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { ai, MODELS } from '../lib/gemini';
import { Sparkles, Image as ImageIcon, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export const CreatePost: React.FC = () => {
  const [caption, setCaption] = useState('');
  const [generating, setGenerating] = useState(false);
  const [image, setImage] = useState<string | null>(null);

  const generateAICaption = async () => {
    if (!image) {
      toast.error("Please upload an image first for AI to analyze.");
      return;
    }

    setGenerating(true);
    try {
      const response = await ai.models.generateContent({
        model: MODELS.FLASH,
        contents: [
          {
            text: "Generate a catchy, engaging social media caption for this image. Include relevant hashtags. The app is NoorBazaar, a social commerce platform.",
          },
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: image.split(',')[1],
            },
          },
        ],
      });

      if (response.text) {
        setCaption(response.text);
        toast.success("AI Caption generated!");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to generate AI caption.");
    } finally {
      setGenerating(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col gap-6 p-4 pb-20">
      <h1 className="text-2xl font-bold tracking-tighter font-display">Create <span>Post</span></h1>
      
      <Card className="overflow-hidden border-white/10 bg-white/5 backdrop-blur-lg rounded-[32px]">
        <CardContent className="p-0">
          {image ? (
            <div className="relative aspect-square">
              <img src={image} alt="Upload preview" className="h-full w-full object-cover opacity-80" />
              <Button 
                variant="secondary" 
                size="sm" 
                className="absolute bottom-4 right-4 glass rounded-xl"
                onClick={() => setImage(null)}
              >
                Change
              </Button>
            </div>
          ) : (
            <label className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-2 hover:bg-white/10 transition-colors">
              <ImageIcon className="h-10 w-10 text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">Upload Photo or Video</span>
              <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
            </label>
          )}
        </CardContent>
      </Card>

      <div className="flex flex-col gap-4 ai-glow p-5 rounded-[24px] bg-gradient-to-br from-[#1A1A1A] to-[#0A0A0A]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            <label className="text-xs font-bold uppercase tracking-widest text-primary">Noor AI Assistant</label>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-8 gap-1 text-primary hover:bg-primary/10"
            onClick={generateAICaption}
            disabled={generating || !image}
          >
            {generating ? <Loader2 className="h-3 w-3 animate-spin" /> : <span className="text-[10px] font-bold uppercase">Generate</span>}
          </Button>
        </div>
        <textarea
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          placeholder="AI will help you write a catchy caption..."
          className="min-h-[100px] w-full bg-transparent text-sm focus:outline-none resize-none text-white/90 leading-relaxed"
        />
      </div>

      <Button className="w-full rounded-2xl h-14 font-bold text-lg shadow-xl shadow-primary/10" size="lg">Share to NoorBazaar</Button>
    </div>
  );
};

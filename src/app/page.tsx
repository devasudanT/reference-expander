'use client';

import React, { useState, useRef } from 'react';
import { Copy, Download, Info, FileEdit, Trash2, FileText, Zap, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';

// TypeScript types
type BibleReference = {
  book: string;
  chapter: number;
  verses: string;
};

// Tamil Bible book abbreviations and their full names
const tamilBookAbbreviations: Record<string, string> = {
  "ஆதி.": "ஆதியாகமம்", "ஆதி": "ஆதியாகமம்",
  "யாத்.": "யாத்திராகமம்", "யாத்": "யாத்திராகமம்",
  "லேவி.": "லேவியராகமம்", "லேவி": "லேவியராகமம்",
  "எண்.": "எண்ணாகமம்", "எண்": "எண்ணாகமம்",
  "உபா.": "உபாகமம்", "உபா": "உபாகமம்",
  "யோசு.": "யோசுவா", "யோசு": "யோசுவா",
  "நியா.": "நியாயாதிபதிகள்", "நியா": "நியாயாதிபதிகள்",
  "ரூத்.": "ரூத்", "ரூத்": "ரூத்",
  "1சாமு.": "1 சாமுவேல்", "1சாமு": "1 சாமுவேல்",
  "2சாமு.": "2 சாமுவேல்", "2சாமு": "2 சாமுவேல்",
  "1ராஜா.": "1 இராஜாக்கள்", "1ராஜா": "1 இராஜாக்கள்",
  "2ராஜா.": "2 இராஜாக்கள்", "2ராஜா": "2 இராஜாக்கள்",
  "1நாளா.": "1 நாளாகமம்", "1நாளா": "1 நாளாகமம்",
  "2நாளா.": "2 நாளாகமம்", "2நாளா": "2 நாளாகமம்",
  "எஸ்றா.": "எஸ்றா", "எஸ்றா": "எஸ்றா",
  "நெகே.": "நெகேமியா", "நெகே": "நெகேமியா",
  "எஸ்த.": "எஸ்தர்", "எஸ்த": "எஸ்தர்",
  "யோபு.": "யோபு", "யோபு": "யோபு",
  "சங்.": "சங்கீதம்", "சங்": "சங்கீதம்", "சங்கீதங்கள்": "சங்கீதம்",
  "நீதி.": "நீதிமொழிகள்", "நீதி": "நீதிமொழிகள்",
  "பிரச.": "பிரசங்கி", "பிரச": "பிரசங்கி",
  "உன்.": "உன்னதப்பாட்டு", "உன்": "உன்னதப்பாட்டு",
  "ஏசா.": "ஏசாயா", "ஏசா": "ஏசாயா",
  "எரே.": "எரேமியா", "எரே": "எரேமியா",
  "புல.": "புலம்பல்", "புல": "புலம்பல்",
  "எசே.": "எசேக்கியேல்", "எசே": "எசேக்கியேல்",
  "தானி.": "தானியேல்", "தானி": "தானியேல்",
  "ஓசி.": "ஓசியா", "ஓசி": "ஓசியா",
  "யோவே.": "யோவேல்", "யோவே": "யோவேல்",
  "ஆமோ.": "ஆமோஸ்", "ஆமோ": "ஆமோஸ்",
  "ஓப.": "ஓபதியா", "ஓப": "ஓபதியா",
  "யோனா.": "யோனா", "யோனா": "யோனா",
  "மீகா.": "மீகா", "மீகா": "மீகா",
  "நாகூ.": "நாகூம்", "நாகூ": "நாகூம்",
  "ஆப.": "ஆபகூக்", "ஆப": "ஆபகூக்",
  "செப்.": "செப்பனியா", "செப்": "செப்பனியா",
  "ஆகாய்.": "ஆகாய்", "ஆகாய்": "ஆகாய்",
  "சகரி.": "சகரியா", "சகரி": "சகரியா",
  "மலா.": "மல்கியா", "மலா": "மல்கியா",
  "மத்.": "மத்தேயு", "மத்": "மத்தேயு",
  "மாற்கு.": "மாற்கு", "மாற்கு": "மாற்கு",
  "லூக்கா.": "லூக்கா", "லூக்கா": "லூக்கா",
  "யோவா.": "யோவான்", "யோவா": "யோவான்",
  "அப்.": "அப்போஸ்தலர்", "அப்": "அப்போஸ்தலர்",
  "ரோம.": "ரோமர்", "ரோம": "ரோமர்",
  "1கொரி.": "1 கொரிந்தியர்", "1கொரி": "1 கொரிந்தியர்",
  "2கொரி.": "2 கொரிந்தியர்", "2கொரி": "2 கொரிந்தியர்",
  "கலா.": "கலாத்தியர்", "கலா": "கலாத்தியர்",
  "எபே.": "எபேசியர்", "எபே": "எபேசியர்",
  "பிலி.": "பிலிப்பியர்", "பிலி": "பிலிப்பியர்",
  "கொலோ.": "கொலோசெயர்", "கொலோ": "கொலோசெயர்",
  "1தெச.": "1 தெசலோனிக்கேயர்", "1தெச": "1 தெசலோனிக்கேயர்",
  "2தெச.": "2 தெசலோனிக்கேயர்", "2தெச": "2 தெசலோனிக்கேயர்",
  "1தீமோ.": "1 தீமோத்தேயு", "1தீமோ": "1 தீமோத்தேயு",
  "2தீமோ.": "2 தீமோத்தேயு", "2தீமோ": "2 தீமோத்தேயு",
  "தீத்.": "தீத்து", "தீத்": "தீத்து",
  "பிலே.": "பிலேமோன்", "பிலே": "பிலேமோன்",
  "எபி.": "எபிரேயர்", "எபி": "எபிரேயர்",
  "யாக்.": "யாக்கோபு", "யாக்": "யாக்கோபு",
  "1பேது.": "1 பேதுரு", "1பேது": "1 பேதுரு",
  "2பேது.": "2 பேதுரு", "2பேது": "2 பேதுரு",
  "1யோவா.": "1 யோவான்", "1யோவா": "1 யோவான்",
  "2யோவா.": "2 யோவான்", "2யோவா": "2 யோவான்",
  "3யோவா.": "3 யோவான்", "3யோவா": "3 யோவான்",
  "யூதா.": "யூதா", "யூதா": "யூதா",
  "வெளி.": "வெளிப்படுத்துதல்", "வெளி": "வெளிப்படுத்துதல்",
};

// English Bible book abbreviations and their full names (no longer used)
// Kept for reference but not used in the application

// Create lowercase versions of the maps for efficient lookup
const lowerCaseTamilBookAbbreviations: Record<string, string> = {};

// Populate the lowercase map
Object.keys(tamilBookAbbreviations).forEach(key => {
  lowerCaseTamilBookAbbreviations[key.toLowerCase()] = tamilBookAbbreviations[key];
});

// Regex to find potential Bible references - including those in parentheses
const bibleReferenceRegex = /(?:\()?([\u0B80-\u0BFF\w]+\.?)\s*(\d+):(\d+(?:-\d+)?)(?:\))?/g;

export default function BibleReferenceExpander() {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [expandedCount, setExpandedCount] = useState(0);
  const [showInfoTooltip, setShowInfoTooltip] = useState(false);
  const outputRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  // Test function to verify the regex and expansion
  const testWithExample = () => {
    const exampleText = "தேவன் தீர்க்கதரிசனத்தில் [A113] (எசே. 16:48-63) யூதர்களிடம் வஞ்சப்புகழ்ச்சியாகப் பேசியிருக்க வேண்டும் என்றும், சங்.23:1 அவர்களை முந்தின சீருக்குக் கொண்டுவரும் எண்ணமோ நோக்கமோ அவருக்கு இல்லை என்றும் சிலர் கருதுகின்றனர். (எசே. 16:60-63) \"ஆகிலும் உன் இளவயதில்";
    setInputText(exampleText);
  };

  const expandReferences = () => {
    setIsLoading(true);
    let count = 0;
    
    const processedText = inputText.replace(bibleReferenceRegex, (match, bookAbbr, chapter, verses, offset, fullText) => {
      const trimmedBookAbbr = bookAbbr.trim();
      const lowerCaseAbbr = trimmedBookAbbr.toLowerCase();
      
      const tamilFullName = lowerCaseTamilBookAbbreviations[lowerCaseAbbr];
      
      if (tamilFullName) {
        count++;
        
        // Check if the original match had parentheses and preserve them
        const hasOpeningParen = match.includes('(');
        const hasClosingParen = match.includes(')');
        
        let result = '';
        if (hasOpeningParen) result += '(';
        result += `<span class="bg-yellow-200 dark:bg-yellow-700 rounded px-1">${tamilFullName} ${chapter}:${verses}</span>`;
        if (hasClosingParen) result += ')';
        
        return result;
      } else {
        return match;
      }
    });
    
    setExpandedCount(count);
    setOutputText(processedText);
    setIsLoading(false);
    
    // Scroll to the output section after processing
    if (outputRef.current) {
      outputRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const clearText = () => {
    setInputText('');
    setOutputText('');
    setExpandedCount(0);
  };

  const copyToClipboard = () => {
    if (outputRef.current) {
      const tempTextArea = document.createElement('textarea');
      tempTextArea.value = outputRef.current.innerText;
      document.body.appendChild(tempTextArea);
      tempTextArea.select();
      document.execCommand('copy');
      document.body.removeChild(tempTextArea);
      
      toast({
        title: "Copied to clipboard",
        description: "The expanded text has been copied to your clipboard.",
        duration: 2000,
      });
    }
  };

  const downloadOutput = () => {
    if (outputRef.current) {
      const element = document.createElement('a');
      const file = new Blob([outputRef.current.innerText], { type: 'text/plain' });
      element.href = URL.createObjectURL(file);
      element.download = 'expanded_bible_references.txt';
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 text-gray-900 dark:text-gray-100 font-sans antialiased">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Modern Header */}
        <header className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4">
            Bible Verse Reference Expander
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Transform abbreviated Tamil Bible references into their full, meaningful names with intelligent parsing
          </p>
        </header>

        {/* Modern Main Content */}
        <main className="space-y-8">
          {/* Input Section */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 p-6 md:p-8">
            <div className="flex items-center mb-6">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mr-3">
                <FileEdit className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Input Text</h2>
            </div>
            <Textarea
              id="inputText"
              className="w-full h-52 p-4 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-lg resize-none transition-all duration-200"
              style={{ fontFamily: 'var(--font-tiro-tamil), serif' }}
              placeholder="தேவன் தீர்க்கதரிசனத்தில் [A113] (எசே. 16:48-63) யூதர்களிடம் வஞ்சப்புகழ்ச்சியாகப் பேசியிருக்க வேண்டும் என்றும், சங்.23:1 அவர்களை முந்தின சீருக்குக் கொண்டுவரும் எண்ணமோ நோக்கமோ அவருக்கு இல்லை என்றும் சிலர் கருதுகின்றனர்."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            />
          </div>

          {/* Modern Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              onClick={expandReferences}
              className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              disabled={isLoading || !inputText.trim()}
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Expanding...
                </div>
              ) : (
                <div className="flex items-center justify-center">
                  <Zap className="w-5 h-5 mr-2" />
                  Expand References
                </div>
              )}
            </Button>
            <Button
              onClick={clearText}
              variant="outline"
              className="flex-1 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-semibold py-4 px-8 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200"
              disabled={isLoading}
            >
              <div className="flex items-center justify-center">
                <Trash2 className="w-5 h-5 mr-2" />
                Clear Text
              </div>
            </Button>
            <Button
              onClick={testWithExample}
              variant="outline"
              className="flex-1 border-2 border-indigo-300 dark:border-indigo-600 text-indigo-700 dark:text-indigo-300 font-semibold py-4 px-8 rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all duration-200"
            >
              <div className="flex items-center justify-center">
                <FileText className="w-5 h-5 mr-2" />
                Load Example
              </div>
            </Button>
          </div>

          {/* Modern Output Section */}
          {outputText && (
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 p-6 md:p-8" ref={outputRef}>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center mr-3">
                    <svg className="w-5 h-5 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Expanded Text</h2>
                </div>
                <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 px-3 py-1 rounded-full text-sm font-medium">
                  {expandedCount} references updated
                </Badge>
              </div>
              
              <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-6 mb-6 border border-gray-200 dark:border-gray-700">
                <div
                  className="text-gray-900 dark:text-gray-100 text-lg leading-relaxed whitespace-pre-wrap"
                  style={{ fontFamily: 'var(--font-tiro-tamil), serif' }}
                  dangerouslySetInnerHTML={{ __html: outputText }}
                />
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button onClick={copyToClipboard} className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200">
                  <Copy className="mr-2 h-4 w-4" />
                  Copy to Clipboard
                </Button>
                <Button onClick={downloadOutput} className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200">
                  <Download className="mr-2 h-4 w-4" />
                  Download Output
                </Button>
              </div>
              
              <div className="mt-4 flex items-center text-sm text-gray-500 dark:text-gray-400">
                <Info className="h-4 w-4 mr-2 text-blue-500" />
                <span>Expanded references are highlighted in yellow for easy identification</span>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Modern Fixed "Expand References" button for mobile */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm border-t border-gray-200 dark:border-gray-700 shadow-2xl md:hidden">
        <Button
          onClick={expandReferences}
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={isLoading || !inputText.trim()}
        >
          {isLoading ? (
            <div className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Expanding...
            </div>
          ) : (
            <div className="flex items-center justify-center">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Expand References
            </div>
          )}
        </Button>
      </div>
    </div>
  );
}
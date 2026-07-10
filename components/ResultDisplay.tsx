import React, { useState } from 'react';

interface ResultDisplayProps {
    mediaUrl: string;
    mediaType: 'image' | 'video';
    prompt: string;
    requireSignIn: () => boolean;
    onPlay?: () => void;
    onPause?: () => void;
    onSeeked?: (time: number) => void;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ mediaUrl, mediaType, prompt, requireSignIn, onPlay, onPause, onSeeked }) => {
    const [isMuted, setIsMuted] = useState(true);

    const downloadMedia = () => {
        if (!requireSignIn()) {
            return;
        }
        // Note: Manual filters and audio settings applied via CSS/HTML properties won't be reflected in the direct download.
        // A real app would require server-side processing (e.g., with FFmpeg) to apply these changes to the file permanently.
        alert("Downloading the original, unprocessed media file.");

        const link = document.createElement('a');
        link.href = mediaUrl;
        const fileExtension = mediaType === 'video' ? 'mp4' : 'jpg';
        const fileName = prompt.substring(0, 20).replace(/\s/g, '_') || 'generated_media';
        link.download = `${fileName}.${fileExtension}`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
    
    return (
        <div className="w-full bg-gray-900 p-4 rounded-lg">
            <h3 className="text-lg font-semibold mb-4 text-gray-200">Result</h3>
            <div className="relative group rounded-lg overflow-hidden shadow-lg bg-black">
                {mediaType === 'image' ? (
                    <img src={mediaUrl} alt={prompt} className="w-full h-auto object-contain max-h-[70vh]" />
                ) : (
                    <video 
                        src={mediaUrl} 
                        controls 
                        autoPlay 
                        loop 
                        muted={isMuted} 
                        onPlay={onPlay}
                        onPause={onPause}
                        onSeeked={(e) => onSeeked?.(e.currentTarget.currentTime)}
                        className="w-full h-auto object-contain max-h-[70vh]" 
                    />
                )}
            </div>
            {mediaType === 'video' && (
                <div className="mt-4 flex items-center">
                    <input type="checkbox" id="mute-toggle" checked={isMuted} onChange={() => setIsMuted(!isMuted)} className="w-4 h-4 text-cyan-600 bg-gray-700 border-gray-600 rounded focus:ring-cyan-500" />
                    <label htmlFor="mute-toggle" className="ml-2 text-sm font-medium text-gray-300">Mute Video's Original Audio</label>
                </div>
            )}
            <button
                onClick={downloadMedia}
                className="w-full mt-4 bg-green-600 text-white font-semibold py-3 px-4 rounded-lg hover:bg-green-700 transition-colors duration-200 flex items-center justify-center"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
                Download
            </button>
        </div>
    );
};

export default ResultDisplay;
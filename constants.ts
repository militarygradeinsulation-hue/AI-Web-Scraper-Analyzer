
import { ScrapedData, HistoryItem } from './types';

export const MOCK_URL = 'https://gen.hexa3d.io/free-online-ai-3d-image-to-model-generator';

export const MOCK_SCRAPED_DATA: ScrapedData = {
  "markdown": "[![hexa logo](https://gen.hexa3d.io/assets/images/hexa-logo.svg)![hexa logo text](https://gen.hexa3d.io/assets/images/hexa-logo-text.svg)gen](https://gen.hexa3d.io/)\n\ngenerate ^\n\n### 3D Generation\n\n[![undefined](https://gen.hexa3d.io/assets/images/text-to-3d.svg)Text to 3D Convert text prompt into 3D model](https://gen.hexa3d.io/free-online-ai-text-to-3d-model-generator)[![undefined](https://gen.hexa3d.io/assets/images/image-to-3d.svg)Image to 3D Upload image and convert into 3D model](https://gen.hexa3d.io/free-online-ai-3d-image-to-model-generator)[![undefined](https://gen.hexa3d.io/assets/images/ai-texture.svg)AI-texturing Create a new texture for your models](https://gen.hexa3d.io/free-online-ai-texture-generator)\n\n### 2D Generation\n\n[![undefined](https://gen.hexa3d.io/assets/images/picture.svg)Text to image Create images from a text prompt](https://gen.hexa3d.io/free-online-ai-text-to-image-generator)",
  "metadata": {
    "title": "Image to 3D Model AI Generator | Free Online 3D Converter with Textured Output",
    "description": "Convert your images into realistic 3D models instantly with HexaGen’s free online AI 3D model generator. Upload a single image or multiple angles, customize settings (PBR, 1K–4K resolution, smoothness, face count), and download textured 3D models ready for games, AR/VR, or 3D printing.",
    "sourceURL": "https://gen.hexa3d.io/free-online-ai-3d-image-to-model-generator",
    "url": "https://gen.hexa3d.io/free-online-ai-3d-image-to-model-generator",
    "statusCode": 200,
  }
};

export const MOCK_HISTORY: HistoryItem[] = [
    { id: '1', url: 'gen.hexa3d.io/free-online-ai-3d-image-to-model-generator', status: 'Success', timestamp: 'Oct 23, 2025 3:23 PM' },
    { id: '2', url: 'bookshelf.vitalsource.com/reader/books/9781307985436/pageid/4', status: 'Success', timestamp: 'Oct 22, 2025 11:55 AM' },
    { id: '3', url: 'playgroundequipment.acumatica.com/(W(2))/Main?ScreenId=SM301000', status: 'Success', timestamp: 'Oct 21, 2025 8:03 PM' },
    { id: '4', url: 'seller.playgrounds.com/fm/structurecard?entry_type=3', status: 'Success', timestamp: 'Oct 21, 2025 10:52 AM' },
    { id: '5', url: 'seller.playgrounds.com/fmmproduct', status: 'Success', timestamp: 'Oct 20, 2025 9:32 AM' },
];

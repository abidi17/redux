
import './App.css';
import { useState } from 'react';
import MoviesListe from './MoviesListe';

function App() {
  const[movies,setMovies]=useState(  [ {
    id:1,
    title: "Echoes of Tomorrow",
    description:
      "In a near-future city, a burned-out detective uncovers a conspiracy that allows memories to be rewritten.",
    posterURL: "https://picsum.photos/id/1011/300/450",
    rating: 4.3,
    trailer:"https://www.youtube.com/embed/v9YBLB68-E8?si=tAgq3C-HLVIzFQuJ"
  },
  {
    id:2,
    title: "Midnight Atlas",
    description:
      "A lone cartographer discovers a map that changes every night, leading him across forgotten worlds.",
    posterURL: "https://picsum.photos/id/1015/300/450",
    rating: 4.6,
    trailer:"https://www.youtube.com/embed/dc8RWE0bdN0?si=c4WlhkfFt6oH96SO"
  },
  {
    id:3,
    title: "Neon Harbor",
    description:
      "Smugglers and hackers collide in a glowing port city where nothing stays hidden for long.",
    posterURL: "https://picsum.photos/id/1025/300/450",
    rating: 4.1,
    trailer:"https://www.youtube.com/embed/VqkKXDMqTog?si=oat66ecydDBUiAh_" 
  },

  { 
    id:4,
    title: "The Last Signal",
    description:
      "After Earth goes silent, a deep-space engineer receives a transmission that shouldn’t exist.",
    posterURL: "https://picsum.photos/id/1031/300/450",
    rating: 4.4,
    trailer:"https://www.youtube.com/embed/XeKNP8GjAVE?si=FCXk7FoJ7ztAZCNL" 
  },
  {
    id:5,
    title: "Glass Skies",
    description:
      "In a floating metropolis, a pilot uncovers the truth behind the city’s fragile survival.",
    posterURL: "https://picsum.photos/id/1043/300/450",
    rating: 4.0,
    trailer:"https://www.youtube.com/embed/oXBh3CFAVTQ?si=HVRSl-Fxx3t6IWRu"

  },
  {
    id:6,
    title: "Clockwork Hearts",
    description:
      "Two strangers connected by time-crossing machines must fix the past to save their future.",
    posterURL: "https://picsum.photos/id/1050/300/450",
    rating: 4.5,
    trailer:"https://www.youtube.com/embed/32pHvXsxa9o?si=2N5Cx7K23r06quON"
  }
    
  
]
)
  return (
    <div className="App">
       <div className="App">
    <MoviesListe movies={movies}/>
  </div>
    </div>
  );
}

export default App;

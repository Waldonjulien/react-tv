import "./shows.css";
import { useState } from "react";
import EpisodeList from "../episodes/EpisodeList";
import EpisodeDetails from "../episodes/EpisodeDetails";

/** Allows users to browse through the episodes of the given show */
export default function ShowDetails({ shows }) {
  const [selectedEpisode, setSelectedEpisode] = useState();

  if (!shows) {
    return <p> Please select a show. </p>;
  }

  return (
    <div className="show-details">
      <EpisodeList
        name={shows.name}
        episodes={shows.episodes}
        selectedEpisode={selectedEpisode}
        setSelectedEpisode={setSelectedEpisode}
      />
      <EpisodeDetails episode={selectedEpisode} />
    </div>
  );
}

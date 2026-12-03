// file: components/ActorsInput.tsx
// author: Caelan Abugan
// date: 12/01/2026
// this component lets the user add and remove actors one at a time for a movie.
// it takes in the current list of actors, a function to update that list, and an error message to show.
// when the user types a name and presses add (or enter), it trims the spaces and skips blank names.
// each actor shows up as a little tag with an x button to remove it.
// the output is the updated actors array sent back up to the movie form through onChange.

"use client";

import { useState } from "react";

type Props = {
  actors: string[];
  onChange: (actors: string[]) => void;
  error?: string;
};

export default function ActorsInput({ actors, onChange, error }: Props) {
  const [name, setName] = useState("");
  const [inputError, setInputError] = useState("");

  // add the typed actor to the list
  function addActor() {
    const cleaned = name.trim().replace(/\s+/g, " ");

    if (!cleaned) {
      setInputError("type an actor name first");
      return;
    }

    onChange([...actors, cleaned]);
    setName("");
    setInputError("");
  }

  // remove an actor by their spot in the list
  function removeActor(index: number) {
    onChange(actors.filter((_, i) => i !== index));
  }

  return (
    <div>
      <label htmlFor="actor-name" className="block font-medium mb-1">
        Actors
      </label>

      {/* text box + add button*/}
      <div className="flex gap-2">
        <input
          id="actor-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => {
            //enter adds the actor instead of submitting the whole form
            if (e.key === "Enter") {
              e.preventDefault();
              addActor();
            }
          }}
          placeholder="e.g. Keanu Reeves"
          className="flex-1 border rounded px-3 py-2"
        />
        <button
          type="button"
          onClick={addActor}
          className="border rounded px-3 py-2"
        >
          Add
        </button>
      </div>
      {/* list of added actors*/}
      {actors.length > 0 && (
        <ul className="flex flex-wrap gap-2 mt-2">
          {actors.map((actor, i) => (
            <li
              key={actor + i}
              className="flex items-center gap-1 border rounded-full px-3 py-1 text-sm"
            >
              {actor}
              <button
                type="button"
                onClick={() => removeActor(i)}
                aria-label={`remove ${actor}`}
                className="ml-1 font-bold"
              >
                x
              </button>
            </li>
          ))}
        </ul>
      )}

      {/*errors*/}
      {(inputError || error) && (
        <p className="text-red-600 text-sm mt-1">{inputError || error}</p>
      )}
    </div>
  );
}

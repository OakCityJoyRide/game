![Oak City Joyride](pictures/cover.jpg)

# Oak City Joyride

A free driving game set in Raleigh, North Carolina, at one-to-one scale. Real streets, real hills, 66 missions, 124 postcards, 14 vehicles, and a bear.

**Play in your browser: [oakcityjoyride.app](https://oakcityjoyride.app)**  ·  [Watch the trailer](https://www.youtube.com/watch?v=rq4ZCfqnNqM)

## Download

| | |
|---|---|
| **[Mac](https://github.com/OakCityJoyRide/game/releases/latest/download/Oak-City-Joyride-Mac.zip)** | Apple silicon (M1 or newer) |
| **[Windows](https://github.com/OakCityJoyRide/game/releases/latest/download/Oak-City-Joyride-Windows.zip)** | Windows 10 or 11, 64-bit |

This is a homemade game, so your computer has not heard of it and will ask if you are sure the first time.

**First time on a Mac**

1. Unzip it, drag the game to Applications and open it. Your Mac will say it cannot check it. Click **Done**.
2. Open **System Settings**, then **Privacy & Security**, and scroll down.
3. Click **Open Anyway** next to Oak City Joyride.

**First time on Windows**

1. Right-click the zip, choose **Extract All**, and open Oak City Joyride in the new folder.
2. If a blue box appears, click **More info**, then **Run anyway**.

## Controls

A keyboard or a game controller, and touch on an iPhone or iPad in the browser version. The full list is under **Controls** in the game.

| | |
|---|---|
| ![Dorton Arena, with a ramp somebody left there](pictures/dorton.jpg) | ![The acorn car](pictures/acorn.jpg) |
| ![The Pullen Park carousel](pictures/carousel.jpg) | ![Being followed by the police](pictures/police.jpg) |

## Source code

Everything the game is made of is in this repository: the code in `src`, the map and textures in `game`, and the thin shells for the desktop apps and the website in `mac` and `web`. To run it yourself you need [Node.js](https://nodejs.org):

    npm install
    npm start

Then open http://127.0.0.1:8123 in your browser.

The code is open source under the [MIT License](LICENSE). A few things in here have their own terms: the map file (`game/data/raleigh.bin`) is under the Open Database License, the lettering is Nunito under the SIL Open Font License, and the surface textures come from Poly Haven (CC0). The names of real places and businesses belong to their owners.

## Credits

A love letter to Raleigh. This is a work of fiction: the characters, their missions and what businesses do in the game are made up, and any likeness to a real person is a coincidence.

Oak City Joyride is an independent, free fan project. It is not affiliated with, sponsored by or endorsed by the City of Raleigh, Wake County, the State of North Carolina, NC State University or any other school, team, business or organization shown in it. Names and trademarks belong to their owners and appear only to identify real places.

The map is a cartoon, so do not use it to find your way. The game is provided as is, without a warranty of any kind.

- Streets, places, parks and paths: © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), Open Database License. Extract by Geofabrik.
- Buildings: Overture Maps Foundation, including OpenStreetMap contributors and Microsoft building footprints (ODbL).
- Elevation: U.S. Geological Survey 3D Elevation Program. Aerial reference: USDA National Agriculture Imagery Program via USGS.
- Tree and roof heights: 2015 statewide lidar, North Carolina Floodplain Mapping Program, via NOAA Digital Coast.
- Tree canopy: Meta and World Resources Institute, High Resolution Canopy Height Maps (CC BY 4.0).
- Lane counts, widths and traffic volumes: North Carolina Department of Transportation. Building details: Wake County real estate records.
- Surface textures: adapted from Poly Haven (CC0).
- Software: three.js (MIT), Earcut (ISC), Electron (MIT). Lettering on Windows: Nunito (SIL Open Font License).

The map data built into the game is adapted from OpenStreetMap and Overture data and is available under the [Open Database License](https://opendatacommons.org/licenses/odbl/1-0/).

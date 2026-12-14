# CampusConnectIC

## Project Description

The purpose of the website is to bring useful campus information and resources together in one place. Students can check local weather, campus events, find helpful college and community resources, and view an interactive campus map.

## Technologies Used

- HTML5: Structures the website and its content.
- CSS3: Provides custom styling, layout, and responsive design.
- JavaScript: Handles interactive features, event searching, and weather information.
- Bootstrap 5.3.8: Provides responsive layout components and styling.
- Open-Meteo API: Retrieves current weather conditions and a five-day forecast for Jacksonville, Illinois.
- Leaflet 1.9.4: Provides the interactive campus map.
- OpenStreetMap: Supplies map tiles used by the campus map.
- GitHub: Stores the project source code and tracks development.
- GitHub Pages: Hosts the deployed website.

## Features and How to Use Them

# 1. Local Weather

The homepage displays current weather conditions and a five-day forecast for Jacksonville, Illinois.

- View the current temperature and weather conditions.
- Check the feels-like temperature, humidity, and wind speed.
- View the upcoming five-day forecast.
- Use the Refresh Weather button to retrieve updated information.

Weather information is retrieved from the Open-Meteo API.

# 2. Campus Events

The What's Happening page allows students to explore example campus events.

- Search events by name or description.
- Filter events by category.
- Browse event dates, times, locations, and descriptions.
- Clear the search to display all available events.

The events currently displayed are fictional examples created for this project.

# 3. Campus Resources

The Campus Resources page provides links to useful Illinois College and Jacksonville community resources.

Examples include:

- Academic support and library resources.
- Health and wellness services.
- Counseling resources.
- Student services and technology support.
- Food assistance and basic needs resources.
- Local Jacksonville community resources.

Students can select the links to visit the corresponding resource websites.

# 4. Interactive Campus Map

The Campus Map page provides an interactive map of selected Illinois College locations.

- View campus locations on the map.
- Select map markers to view location information.
- Select locations from the campus location list to explore them on the map.

The map uses Leaflet and OpenStreetMap.

## Setup Instructions

1. Clone or download the repository from GitHub:

   https://github.com/brendelchase-lab/CampusConnectIC

2. If downloading the project, extract the ZIP file.

3. Open the CampusConnectIC folder in Visual Studio Code or another code editor.

4. Open `index.html` in a web browser.

5. For local development, you can use the Visual Studio Code Live Server extension to run the website locally.

An internet connection is required for external services such as the weather API, Bootstrap, Leaflet, and OpenStreetMap map tiles.

## Deployment Instructions

The website is hosted using GitHub Pages.

To deploy the project:

1. Open the CampusConnectIC repository on GitHub.
2. Navigate to Settings.
3. Select Pages from the sidebar.
4. Under Build and deployment, select Deploy from a branch.
5. Select the `main` branch and the `/ (root)` folder.
6. Save the settings.
7. Once GitHub Pages finishes deploying, visit:

   https://brendelchase-lab.github.io/CampusConnectIC/

When changes are pushed to the main branch, GitHub Pages will update the deployed website.

## Future Improvements and Stretch Goals

Possible future improvements include:

- Integrating a live campus events API instead of using fictional example events.
- Adding another real-time API integration to provide additional useful campus information.
- Improving campus map accuracy and adding more campus locations.
- Adding additional student resources and campus information.
- Improving accessibility and navigation across all pages.
- Expanding the event search with additional filters and features.
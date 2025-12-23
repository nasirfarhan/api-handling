Yet another practice project to get stronger at the basics of how APIs are called and two core edge cases:
                **APIs may throw an error(Use try-catch)**
                **API response may take time(Use asynchronous functions)**
Learnt small yet key comcepts that follows:

>Asynchronous JavaScript and async/await
The project uses async/await to handle asynchronous operations in a readable and structured way. Fetching weather data from an external API is inherently asynchronous, and async/await allows the code to wait for responses without blocking the main thread. This approach improves clarity compared to traditional promise chaining.

>Fetch API and HTTP Requests
Weather data is retrieved using the Fetch API, which sends an HTTP request to the OpenWeather API. The application constructs a dynamic URL using the user-provided city name and an API key. This demonstrates how front-end applications communicate with external services over the network.

>Error Handling and Response Validation
The application checks the HTTP response status before processing the data. If the response is not successful, an error is thrown and handled gracefully. This prevents invalid or incomplete data from being displayed and teaches the importance of handling network failures and invalid requests.

>JSON Data Processing
The weather API returns data in JSON format, which is parsed into a JavaScript object. Specific properties such as city name, temperature, and weather description are extracted using object destructuring. This highlights efficient data extraction from complex API responses.

>Dynamic UI Updates
The user interface updates dynamically based on the fetched weather data. Text content is injected into predefined elements, allowing the page to change without a reload. This demonstrates how JavaScript can render real-time data in the browser.

>Conditional Rendering with CSS Classes
The project uses CSS classes to show or hide elements depending on the application state. Weather information is displayed only when valid data is available, while error messages appear when something goes wrong. This introduces the concept of conditional rendering using class manipulation.

>Separation of Concerns
The application separates responsibilities into distinct functions: fetching data, displaying results, and handling errors. Each function has a single purpose, making the code easier to read, maintain, and debug. This reinforces good software design practices even in small projects.

>Debugging and Inspection
Console logs are used to inspect API responses and data types during development. This helps in understanding how the Fetch API works and how responses are structured. It also encourages developers to actively debug and verify assumptions while coding.

>Practical API Integration
This project demonstrates real-world API integration, including authentication using an API key, constructing request URLs, and handling real data from an external service. It provides a strong foundation for building more advanced applications that rely on third-party APIs.

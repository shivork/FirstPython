
<!DOCTYPE html>
<html lang="en" class="h-full">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SymmetriX AI - Health Dashboard</title>
    <base target="_self">
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdn.jsdelivr.net/npm/@preline/preline@2.0.0/dist/preline.min.js"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <script>
        tailwind.config = {
            darkMode: 'class',
            theme: {
                extend: {
                    colors: {
                        primary: {
                            50: '#f0f9ff',
                            100: '#e0f2fe',
                            200: '#bae6fd',
                            300: '#7dd3fc',
                            400: '#38bdf8',
                            500: '#0ea5e9',
                            600: '#0284c7',
                            700: '#0369a1',
                            800: '#075985',
                            900: '#0c4a6e',
                        }
                    }
                }
            }
        }
    </script>
    <style>
        @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
        }
        .animate-pulse-slow {
            animation: pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        .tab-content {
            display: none;
        }
        .tab-content.active {
            display: block;
            animation: fadeIn 0.3s ease-in-out;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .ai-badge {
            position: relative;
        }
        .ai-badge::after {
            content: "AI";
            position: absolute;
            top: -8px;
            right: -8px;
            background-color: #0ea5e9;
            color: white;
            font-size: 10px;
            font-weight: bold;
            padding: 2px 5px;
            border-radius: 9999px;
        }
    </style>
</head>
<body class="bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 min-h-full">
    <div class="flex flex-col min-h-screen">
        <!-- Header -->
        <header class="bg-white dark:bg-gray-800 shadow-sm sticky top-0 z-10">
            <div class="container mx-auto px-4 py-3 flex justify-between items-center">
                <div class="flex items-center space-x-2">
                    <div class="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">SX</div>
                    <h1 class="text-xl font-bold">SymmetriX AI</h1>
                </div>
                <div class="flex items-center space-x-4">
                    <button id="theme-toggle" class="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
                        <i class="fas fa-moon dark:hidden"></i>
                        <i class="fas fa-sun hidden dark:inline"></i>
                    </button>
                    <div class="relative">
                        <button id="user-menu" class="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                            <i class="fas fa-user"></i>
                        </button>
                        <div id="user-dropdown" class="hidden absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg py-1 z-20">
                            <a href="#" class="block px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700">Profile</a>
                            <a href="#" class="block px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700">Settings</a>
                            <a href="#" class="block px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700">Sign out</a>
                        </div>
                    </div>
                </div>
            </div>
        </header>

        <!-- Main Content -->
        <main class="flex-1 container mx-auto px-4 py-6">
            <!-- Tab Navigation -->
            <div class="flex overflow-x-auto pb-2 mb-6 scrollbar-hide">
                <div class="flex space-x-1">
                    <button data-tab="home" class="tab-btn px-4 py-2 rounded-full font-medium bg-primary-500 text-white">Home</button>
                    <button data-tab="body" class="tab-btn px-4 py-2 rounded-full font-medium hover:bg-gray-200 dark:hover:bg-gray-700">Body</button>
                    <button data-tab="face" class="tab-btn px-4 py-2 rounded-full font-medium hover:bg-gray-200 dark:hover:bg-gray-700">Face</button>
                    <button data-tab="scan" class="tab-btn px-4 py-2 rounded-full font-medium hover:bg-gray-200 dark:hover:bg-gray-700">Scan</button>
                    <button data-tab="mind" class="tab-btn px-4 py-2 rounded-full font-medium hover:bg-gray-200 dark:hover:bg-gray-700">Mind</button>
                    <button data-tab="symmetrix" class="tab-btn px-4 py-2 rounded-full font-medium hover:bg-gray-200 dark:hover:bg-gray-700">SymmetriX AI</button>
                </div>
            </div>

            <!-- Tab Contents -->
            <div id="tab-contents">
                <!-- Home Tab -->
                <div id="home" class="tab-content active">
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <!-- Welcome Card -->
                        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 md:col-span-2 lg:col-span-3">
                            <div class="flex flex-col md:flex-row md:items-center md:justify-between">
                                <div>
                                    <h2 class="text-2xl font-bold mb-1">Welcome back, <span class="text-primary-500">Alex</span>!</h2>
                                    <p class="text-gray-500 dark:text-gray-400">Here's your daily health summary</p>
                                </div>
                                <div class="mt-4 md:mt-0">
                                    <button class="px-4 py-2 bg-primary-500 text-white rounded-lg flex items-center space-x-2">
                                        <i class="fas fa-bolt"></i>
                                        <span>Quick Scan</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        <!-- Daily Summary -->
                        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
                            <div class="flex items-center justify-between mb-4">
                                <h3 class="font-bold text-lg">Daily Summary</h3>
                                <span class="ai-badge px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">AI</span>
                            </div>
                            <div class="space-y-4">
                                <div>
                                    <div class="flex justify-between mb-1">
                                        <span class="text-sm font-medium">Calories In</span>
                                        <span class="text-sm font-medium">1,450/2,000</span>
                                    </div>
                                    <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                                        <div class="bg-green-500 h-2.5 rounded-full" style="width: 72.5%"></div>
                                    </div>
                                </div>
                                <div>
                                    <div class="flex justify-between mb-1">
                                        <span class="text-sm font-medium">Calories Out</span>
                                        <span class="text-sm font-medium">450/600</span>
                                    </div>
                                    <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                                        <div class="bg-blue-500 h-2.5 rounded-full" style="width: 75%"></div>
                                    </div>
                                </div>
                                <div>
                                    <div class="flex justify-between mb-1">
                                        <span class="text-sm font-medium">Water</span>
                                        <span class="text-sm font-medium">4/8 glasses</span>
                                    </div>
                                    <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                                        <div class="bg-cyan-500 h-2.5 rounded-full" style="width: 50%"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- AI Suggestion of the Day -->
                        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
                            <div class="flex items-center justify-between mb-4">
                                <h3 class="font-bold text-lg">AI Suggestion</h3>
                                <span class="ai-badge px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">AI</span>
                            </div>
                            <div class="bg-blue-50 dark:bg-blue-900/30 rounded-lg p-4">
                                <p class="text-sm">"Try adding 10 minutes of stretching to your evening routine to improve flexibility and reduce muscle tension."</p>
                            </div>
                        </div>

                        <!-- Smart Reminders -->
                        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
                            <div class="flex items-center justify-between mb-4">
                                <h3 class="font-bold text-lg">Smart Reminders</h3>
                                <span class="ai-badge px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">AI</span>
                            </div>
                            <ul class="space-y-3">
                                <li class="flex items-start">
                                    <div class="flex-shrink-0 h-5 w-5 text-yellow-500 mt-0.5">
                                        <i class="fas fa-bell"></i>
                                    </div>
                                    <p class="ml-3 text-sm">Take your multivitamin after breakfast</p>
                                </li>
                                <li class="flex items-start">
                                    <div class="flex-shrink-0 h-5 w-5 text-yellow-500 mt-0.5">
                                        <i class="fas fa-bell"></i>
                                    </div>
                                    <p class="ml-3 text-sm">Evening walk at 7:00 PM</p>
                                </li>
                                <li class="flex items-start">
                                    <div class="flex-shrink-0 h-5 w-5 text-yellow-500 mt-0.5">
                                        <i class="fas fa-bell"></i>
                                    </div>
                                    <p class="ml-3 text-sm">Skin care routine before bed</p>
                                </li>
                            </ul>
                        </div>

                        <!-- Routine Tracker -->
                        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 md:col-span-2">
                            <div class="flex items-center justify-between mb-4">
                                <h3 class="font-bold text-lg">Routine Tracker</h3>
                                <span class="ai-badge px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">AI</span>
                            </div>
                            <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div class="bg-gray-100 dark:bg-gray-700 rounded-lg p-3 text-center">
                                    <div class="w-10 h-10 bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center mx-auto mb-2">
                                        <i class="fas fa-check text-green-500"></i>
                                    </div>
                                    <p class="text-sm">Morning</p>
                                    <p class="text-xs text-gray-500 dark:text-gray-400">Completed</p>
                                </div>
                                <div class="bg-gray-100 dark:bg-gray-700 rounded-lg p-3 text-center">
                                    <div class="w-10 h-10 bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center mx-auto mb-2">
                                        <i class="fas fa-check text-green-500"></i>
                                    </div>
                                    <p class="text-sm">Workout</p>
                                    <p class="text-xs text-gray-500 dark:text-gray-400">Completed</p>
                                </div>
                                <div class="bg-gray-100 dark:bg-gray-700 rounded-lg p-3 text-center">
                                    <div class="w-10 h-10 bg-yellow-100 dark:bg-yellow-900/50 rounded-full flex items-center justify-center mx-auto mb-2">
                                        <i class="fas fa-clock text-yellow-500"></i>
                                    </div>
                                    <p class="text-sm">Afternoon</p>
                                    <p class="text-xs text-gray-500 dark:text-gray-400">Pending</p>
                                </div>
                                <div class="bg-gray-100 dark:bg-gray-700 rounded-lg p-3 text-center">
                                    <div class="w-10 h-10 bg-gray-200 dark:bg-gray-600 rounded-full flex items-center justify-center mx-auto mb-2">
                                        <i class="fas fa-ellipsis-h text-gray-500"></i>
                                    </div>
                                    <p class="text-sm">Evening</p>
                                    <p class="text-xs text-gray-500 dark:text-gray-400">Not started</p>
                                </div>
                            </div>
                        </div>

                        <!-- AI Smart Search -->
                        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
                            <div class="flex items-center justify-between mb-4">
                                <h3 class="font-bold text-lg">AI Smart Search</h3>
                                <span class="ai-badge px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">AI</span>
                            </div>
                            <div class="relative">
                                <input type="text" placeholder="Ask anything about health..." class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700">
                                <button class="absolute right-2 top-2 text-primary-500">
                                    <i class="fas fa-search"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Body Tab -->
                <div id="body" class="tab-content">
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <!-- Body Scan Card -->
                        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 md:col-span-2">
                            <div class="flex items-center justify-between mb-4">
                                <h3 class="font-bold text-lg">Body Scan</h3>
                                <span class="ai-badge px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">AI</span>
                            </div>
                            <div class="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
                                <div class="relative">
                                    <div class="w-40 h-60 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                                        <i class="fas fa-user text-4xl text-gray-400"></i>
                                    </div>
                                    <button class="absolute bottom-2 left-1/2 transform -translate-x-1/2 px-4 py-2 bg-primary-500 text-white rounded-lg flex items-center space-x-2">
                                        <i class="fas fa-camera"></i>
                                        <span>Scan Now</span>
                                    </button>
                                </div>
                                <div class="flex-1 space-y-4">
                                    <div>
                                        <h4 class="font-medium mb-2">Last Scan Results</h4>
                                        <div class="grid grid-cols-2 gap-4">
                                            <div class="bg-gray-100 dark:bg-gray-700 p-3 rounded-lg">
                                                <p class="text-xs text-gray-500 dark:text-gray-400">Body Fat</p>
                                                <p class="font-bold">18.5%</p>
                                            </div>
                                            <div class="bg-gray-100 dark:bg-gray-700 p-3 rounded-lg">
                                                <p class="text-xs text-gray-500 dark:text-gray-400">Muscle Mass</p>
                                                <p class="font-bold">42.3%</p>
                                            </div>
                                            <div class="bg-gray-100 dark:bg-gray-700 p-3 rounded-lg">
                                                <p class="text-xs text-gray-500 dark:text-gray-400">Symmetry Score</p>
                                                <p class="font-bold">86/100</p>
                                            </div>
                                            <div class="bg-gray-100 dark:bg-gray-700 p-3 rounded-lg">
                                                <p class="text-xs text-gray-500 dark:text-gray-400">Hydration</p>
                                                <p class="font-bold">Good</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <h4 class="font-medium mb-2">Goal Selector</h4>
                                        <div class="flex space-x-2">
                                            <button class="px-3 py-1 bg-primary-500 text-white rounded-full text-sm">Slim</button>
                                            <button class="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded-full text-sm">Bulk</button>
                                            <button class="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded-full text-sm">Balanced</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- AI Workout Plan -->
                        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
                            <div class="flex items-center justify-between mb-4">
                                <h3 class="font-bold text-lg">AI Workout Plan</h3>
                                <span class="ai-badge px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">AI</span>
                            </div>
                            <div class="space-y-3">
                                <div class="flex items-center justify-between p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
                                    <div class="flex items-center space-x-3">
                                        <div class="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                                            <i class="fas fa-running text-blue-500"></i>
                                        </div>
                                        <span>Cardio</span>
                                    </div>
                                    <span class="text-sm text-gray-500 dark:text-gray-400">30 min</span>
                                </div>
                                <div class="flex items-center justify-between p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
                                    <div class="flex items-center space-x-3">
                                        <div class="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
                                            <i class="fas fa-dumbbell text-purple-500"></i>
                                        </div>
                                        <span>Strength</span>
                                    </div>
                                    <span class="text-sm text-gray-500 dark:text-gray-400">45 min</span>
                                </div>
                                <div class="flex items-center justify-between p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
                                    <div class="flex items-center space-x-3">
                                        <div class="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                                            <i class="fas fa-water text-green-500"></i>
                                        </div>
                                        <span>Flexibility</span>
                                    </div>
                                    <span class="text-sm text-gray-500 dark:text-gray-400">15 min</span>
                                </div>
                            </div>
                            <button class="w-full mt-4 px-4 py-2 bg-primary-500 text-white rounded-lg">View Full Plan</button>
                        </div>

                        <!-- Calories Burn Estimator -->
                        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
                            <div class="flex items-center justify-between mb-4">
                                <h3 class="font-bold text-lg">Calories Burn Estimator</h3>
                                <span class="ai-badge px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">AI</span>
                            </div>
                            <div class="space-y-4">
                                <div>
                                    <label class="block text-sm font-medium mb-1">Activity</label>
                                    <select class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700">
                                        <option>Running</option>
                                        <option>Cycling</option>
                                        <option>Swimming</option>
                                        <option>Weight Training</option>
                                    </select>
                                </div>
                                <div>
                                    <label class="block text-sm font-medium mb-1">Duration (minutes)</label>
                                    <input type="number" value="30" class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700">
                                </div>
                                <div class="bg-blue-50 dark:bg-blue-900/30 rounded-lg p-4 text-center">
                                    <p class="text-sm">Estimated burn</p>
                                    <p class="text-2xl font-bold">287 kcal</p>
                                </div>
                            </div>
                        </div>

                        <!-- Recommended Products -->
                        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 md:col-span-2">
                            <div class="flex items-center justify-between mb-4">
                                <h3 class="font-bold text-lg">Recommended Products</h3>
                                <span class="ai-badge px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">AI</span>
                            </div>
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div class="flex items-center space-x-3 p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
                                    <div class="w-16 h-16 bg-gray-300 dark:bg-gray-600 rounded-lg flex-shrink-0"></div>
                                    <div>
                                        <p class="font-medium">Protein Powder</p>
                                        <p class="text-sm text-gray-500 dark:text-gray-400">For muscle recovery</p>
                                    </div>
                                </div>
                                <div class="flex items-center space-x-3 p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
                                    <div class="w-16 h-16 bg-gray-300 dark:bg-gray-600 rounded-lg flex-shrink-0"></div>
                                    <div>
                                        <p class="font-medium">Resistance Bands</p>
                                        <p class="text-sm text-gray-500 dark:text-gray-400">For home workouts</p>
                                    </div>
                                </div>
                                <div class="flex items-center space-x-3 p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
                                    <div class="w-16 h-16 bg-gray-300 dark:bg-gray-600 rounded-lg flex-shrink-0"></div>
                                    <div>
                                        <p class="font-medium">Foam Roller</p>
                                        <p class="text-sm text-gray-500 dark:text-gray-400">For muscle recovery</p>
                                    </div>
                                </div>
                                <div class="flex items-center space-x-3 p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
                                    <div class="w-16 h-16 bg-gray-300 dark:bg-gray-600 rounded-lg flex-shrink-0"></div>
                                    <div>
                                        <p class="font-medium">Smart Scale</p>
                                        <p class="text-sm text-gray-500 dark:text-gray-400">For body metrics</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Consult Experts -->
                        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
                            <div class="flex items-center justify-between mb-4">
                                <h3 class="font-bold text-lg">Consult Experts</h3>
                                <span class="ai-badge px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">AI</span>
                            </div>
                            <div class="space-y-3">
                                <button class="w-full flex items-center justify-between p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
                                    <div class="flex items-center space-x-3">
                                        <div class="w-8 h-8 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center">
                                            <i class="fas fa-dumbbell text-red-500"></i>
                                        </div>
                                        <span>Fitness Coach</span>
                                    </div>
                                    <i class="fas fa-chevron-right text-gray-400"></i>
                                </button>
                                <button class="w-full flex items-center justify-between p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
                                    <div class="flex items-center space-x-3">
                                        <div class="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                                            <i class="fas fa-utensils text-green-500"></i>
                                        </div>
                                        <span>Dietitian</span>
                                    </div>
                                    <i class="fas fa-chevron-right text-gray-400"></i>
                                </button>
                                <button class="w-full flex items-center justify-between p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
                                    <div class="flex items-center space-x-3">
                                        <div class="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                                            <i class="fas fa-bone text-blue-500"></i>
                                        </div>
                                        <span>Physiotherapist</span>
                                    </div>
                                    <i class="fas fa-chevron-right text-gray-400"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Face Tab -->
                <div id="face" class="tab-content">
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <!-- Face Scan Card -->
                        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 md:col-span-2">
                            <div class="flex items-center justify-between mb-4">
                                <h3 class="font-bold text-lg">Face Scan</h3>
                                <span class="ai-badge px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">AI</span>
                            </div>
                            <div class="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
                                <div class="relative">
                                    <div class="w-40 h-40 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center">
                                        <i class="fas fa-user text-4xl text-gray-400"></i>
                                    </div>
                                    <button class="absolute bottom-2 left-1/2 transform -translate-x-1/2 px-4 py-2 bg-primary-500 text-white rounded-lg flex items-center space-x-2">
                                        <i class="fas fa-camera"></i>
                                        <span>Scan Now</span>
                                    </button>
                                </div>
                                <div class="flex-1 space-y-4">
                                    <div>
                                        <h4 class="font-medium mb-2">Last Scan Results</h4>
                                        <div class="grid grid-cols-2 gap-4">
                                            <div class="bg-gray-100 dark:bg-gray-700 p-3 rounded-lg">
                                                <p class="text-xs text-gray-500 dark:text-gray-400">Skin Tone</p>
                                                <p class="font-bold">Even</p>
                                            </div>
                                            <div class="bg-gray-100 dark:bg-gray-700 p-3 rounded-lg">
                                                <p class="text-xs text-gray-500 dark:text-gray-400">Acne Level</p>
                                                <p class="font-bold">Low</p>
                                            </div>
                                            <div class="bg-gray-100 dark:bg-gray-700 p-3 rounded-lg">
                                                <p class="text-xs text-gray-500 dark:text-gray-400">Symmetry Score</p>
                                                <p class="font-bold">92/100</p>
                                            </div>
                                            <div class="bg-gray-100 dark:bg-gray-700 p-3 rounded-lg">
                                                <p class="text-xs text-gray-500 dark:text-gray-400">Hydration</p>
                                                <p class="font-bold">Good</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <h4 class="font-medium mb-2">Goal Selector</h4>
                                        <div class="flex space-x-2">
                                            <button class="px-3 py-1 bg-primary-500 text-white rounded-full text-sm">V-Shape</button>
                                            <button class="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded-full text-sm">Glow</button>
                                            <button class="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded-full text-sm">Anti-Aging</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Face Yoga Routines -->
                        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
                            <div class="flex items-center justify-between mb-4">
                                <h3 class="font-bold text-lg">Face Yoga Routines</h3>
                                <span class="ai-badge px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">AI</span>
                            </div>
                            <div class="space-y-3">
                                <div class="flex items-center justify-between p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
                                    <div class="flex items-center space-x-3">
                                        <div class="w-8 h-8 bg-pink-100 dark:bg-pink-900 rounded-full flex items-center justify-center">
                                            <i class="fas fa-smile text-pink-500"></i>
                                        </div>
                                        <span>Jawline Definition</span>
                                    </div>
                                    <span class="text-sm text-gray-500 dark:text-gray-400">5 min</span>
                                </div>
                                <div class="flex items-center justify-between p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
                                    <div class="flex items-center space-x-3">
                                        <div class="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
                                            <i class="fas fa-eye text-purple-500"></i>
                                        </div>
                                        <span>Eye Brightening</span>
                                    </div>
                                    <span class="text-sm text-gray-500 dark:text-gray-400">3 min</span>
                                </div>
                                <div class="flex items-center justify-between p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
                                    <div class="flex items-center space-x-3">
                                        <div class="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                                            <i class="fas fa-forehead text-blue-500"></i>
                                        </div>
                                        <span>Forehead Smoothing</span>
                                    </div>
                                    <span class="text-sm text-gray-500 dark:text-gray-400">4 min</span>
                                </div>
                            </div>
                            <button class="w-full mt-4 px-4 py-2 bg-primary-500 text-white rounded-lg">View All Routines</button>
                        </div>

                        <!-- Skincare Routine -->
                        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
                            <div class="flex items-center justify-between mb-4">
                                <h3 class="font-bold text-lg">Skincare Routine</h3>
                                <span class="ai-badge px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">AI</span>
                            </div>
                            <div class="space-y-3">
                                <div class="flex items-center p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
                                    <div class="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center flex-shrink-0">
                                        <span class="text-sm font-bold">1</span>
                                    </div>
                                    <p class="ml-3">Cleanser (AM/PM)</p>
                                </div>
                                <div class="flex items-center p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
                                    <div class="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center flex-shrink-0">
                                        <span class="text-sm font-bold">2</span>
                                    </div>
                                    <p class="ml-3">Vitamin C Serum (AM)</p>
                                </div>
                                <div class="flex items-center p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
                                    <div class="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center flex-shrink-0">
                                        <span class="text-sm font-bold">3</span>
                                    </div>
                                    <p class="ml-3">Moisturizer (AM/PM)</p>
                                </div>
                                <div class="flex items-center p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
                                    <div class="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center flex-shrink-0">
                                        <span class="text-sm font-bold">4</span>
                                    </div>
                                    <p class="ml-3">Sunscreen (AM)</p>
                                </div>
                            </div>
                        </div>

                        <!-- AI Face Shape Recommender -->
                        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
                            <div class="flex items-center justify-between mb-4">
                                <h3 class="font-bold text-lg">Face Shape Analysis</h3>
                                <span class="ai-badge px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">AI</span>
                            </div>
                            <div class="bg-blue-50 dark:bg-blue-900/30 rounded-lg p-4 text-center">
                                <p class="text-sm">Your face shape</p>
                                <p class="text-2xl font-bold mb-2">Oval</p>
                                <p class="text-xs">Best hairstyles, glasses, and makeup for your face shape</p>
                            </div>
                            <button class="w-full mt-4 px-4 py-2 bg-primary-500 text-white rounded-lg">View Recommendations</button>
                        </div>

                        <!-- Skin Products -->
                        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 md:col-span-2">
                            <div class="flex items-center justify-between mb-4">
                                <h3 class="font-bold text-lg">Recommended Skin Products</h3>
                                <span class="ai-badge px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">AI</span>
                            </div>
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div class="flex items-center space-x-3 p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
                                    <div class="w-16 h-16 bg-gray-300 dark:bg-gray-600 rounded-lg flex-shrink-0"></div>
                                    <div>
                                        <p class="font-medium">Hyaluronic Acid Serum</p>
                                        <p class="text-sm text-gray-500 dark:text-gray-400">For hydration</p>
                                    </div>
                                </div>
                                <div class="flex items-center space-x-3 p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
                                    <div class="w-16 h-16 bg-gray-300 dark:bg-gray-600 rounded-lg flex-shrink-0"></div>
                                    <div>
                                        <p class="font-medium">Vitamin C Cream</p>
                                        <p class="text-sm text-gray-500 dark:text-gray-400">For brightening</p>
                                    </div>

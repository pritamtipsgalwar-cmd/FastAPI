# Patient Management System

A modern, full-stack web application for managing patient health data efficiently using FastAPI and Python.

## 🌟 Features

- **Patient Management**: View and manage all patient records in a centralized dashboard
- **Smart Sorting**: Sort patients by age, weight, height, or BMI with ascending/descending options
- **BMI Categorization**: Automatic BMI calculation and health status classification (Underweight, Normal, Overweight, Obese)
- **Real-time Search**: Quickly find patients by ID or name
- **Statistical Analysis**: View average age, BMI, and weight across all patients
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Interactive Dashboard**: Modern UI with smooth animations and intuitive controls
- **RESTful API**: Complete API documentation with interactive endpoints
- **Health Status Indicators**: Color-coded BMI status badges for easy identification

## 🛠️ Technology Stack

### Backend
- **FastAPI** - Modern, fast Python web framework
- **Python 3.x** - Programming language
- **Uvicorn** - ASGI server
- **Pydantic** - Data validation

### Frontend
- **HTML5** - Markup structure
- **CSS3** - Modern styling with gradients and animations
- **JavaScript** - Interactive functionality
- **Responsive Design** - Mobile-first approach

### Database
- **JSON** - Patient data storage format
- **patients.json** - Database file

## 📦 Installation

### Prerequisites
- Python 3.7 or higher
- pip (Python package manager)

### Setup Instructions

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/patient-management-system.git
cd patient-management-system
```

2. **Create a virtual environment**
```bash
python -m venv venv
```

3. **Activate the virtual environment**

**On Windows:**
```bash
venv\Scripts\activate
```

**On macOS/Linux:**
```bash
source venv/bin/activate
```

4. **Install dependencies**
```bash
pip install -r requirements.txt
```

5. **Run the application**
```bash
uvicorn main:app --reload
```

6. **Access the application**
Open your browser and navigate to `http://127.0.0.1:8000`

## 📚 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Home page / Dashboard |
| GET | `/view` | Get all patients |
| GET | `/patient/{patient_id}` | Get specific patient by ID |
| GET | `/sort` | Sort patients by criteria |
| GET | `/about` | About page with project information |
| GET | `/docs` | Interactive API documentation (Swagger UI) |
| GET | `/redoc` | Alternative API documentation (ReDoc) |

## 🔍 Query Parameters

### /sort Endpoint
- `sort_by` (required): Field to sort by - `age`, `weight`, `height`, or `bmi`
- `order` (optional): Sorting order - `asc` (ascending) or `desc` (descending), default is `asc`

**Example:**
```
http://127.0.0.1:8000/sort?sort_by=age&order=desc
```

## 💪 BMI Health Status Categories

| Status | BMI Range |
|--------|-----------|
| Underweight | < 18.5 |
| Normal Weight | 18.5 - 24.9 |
| Overweight | 25 - 29.9 |
| Obese | ≥ 30 |

## 📁 Project Structure

```
patient-management-system/
├── main.py                          # FastAPI application & endpoints
├── patients.json                    # Patient data (JSON database)
├── requirements.txt                 # Python dependencies
├── .gitignore                       # Git ignore file
├── README.md                        # This file
└── aap/
    └── static/
        ├── index.html               # Home page
        ├── dashboard.html           # Main dashboard
        ├── about.html               # About page
        ├── style.css                # Home page styles
        ├── dashboard.css            # Dashboard styles
        ├── about.css                # About page styles
        └── dashboard.js             # Dashboard functionality
```

## 🚀 How to Use

1. **View All Patients**: Navigate to the Dashboard to see all patient records
2. **Sort Data**: Click on Age, Weight, Height, or BMI buttons to sort patients
3. **Change Order**: Toggle between Ascending and Descending order
4. **Search Patients**: Use the search box to find patients by ID or name
5. **View Statistics**: Check the stats cards for average patient data
6. **Check BMI Status**: See health status indicators in the Status column
7. **Refresh Data**: Click the Refresh button to reload all patient records
8. **API Integration**: Use the /docs endpoint for detailed API documentation

## 📝 Patient Data Format

Patient records are stored in `patients.json` with the following structure:

```json
[
  {
    "id": 1,
    "name": "John Doe",
    "age": 35,
    "height": 180,
    "weight": 75,
    "bmi": 23.15
  }
]
```

## 🔧 Configuration

To modify the application, edit the following files:
- `main.py` - Add or modify API endpoints
- `aap/static/dashboard.html` - Modify UI structure
- `aap/static/dashboard.css` - Customize styling
- `aap/static/dashboard.js` - Add or modify functionality

## 📦 Dependencies

See `requirements.txt` for the complete list of dependencies:
- FastAPI
- Uvicorn
- Pydantic

## 🐛 Troubleshooting

### "Directory 'aap/static' does not exist"
Make sure the `aap/static/` directory exists with all required files.

### Port 8000 already in use
Run on a different port:
```bash
uvicorn main:app --reload --port 8001
```

### Module not found errors
Make sure all dependencies are installed:
```bash
pip install -r requirements.txt
```

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Patient Management System - Created with ❤️ for better healthcare data management

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues and enhancement requests.

## 📞 Support

For technical support or questions, please open an issue on GitHub.

---

**Happy Healthcare Management! 👨‍⚕️**
# fastapi-project

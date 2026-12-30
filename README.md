> **Lab demonstration — not production.** Simulated parking occupancy; no real sensors. Backend-independent demonstration UI: existing frontend uses local synthetic data; any separately supplied backend is a separate prototype. Original conceptual claims and benchmark figures below are unverified. [Engineering audit and limitations](docs/LABS_AUDIT.md).

**Frontend local preview:** `cd code/frontend && npm install && npm run dev` (sample data only).

# SmartPark
# AI-Driven Urban Parking Prediction System

[![FastAPI](https://img.shields.io/badge/FastAPI-0.109.0-green?style=for-the-badge&logo=fastapi)](https://fastapi.tiangolo.com)
[![React](https://img.shields.io/badge/React-18.2.0-blue?style=for-the-badge&logo=react)](https://reactjs.org)
[![AI/ML](https://img.shields.io/badge/AI-ML-blue?style=for-the-badge&logo=tensorflow)](https://tensorflow.org)
[![License](https://img.shields.io/badge/License-MIT-purple?style=for-the-badge)](LICENSE)

> Intelligent parking management for smarter cities

## 🌟 Overview

SmartPark is an AI-powered urban parking prediction and optimization system that uses machine learning to forecast parking demand, implement dynamic pricing, and provide real-time recommendations to drivers. It transforms traditional parking into a smart, efficient urban service.

## ✨ Features

- **Demand Prediction**: ML-powered forecasting up to 24 hours ahead
- **Dynamic Pricing**: Automated rate adjustment based on demand
- **Real-time Monitoring**: IoT sensor integration for live occupancy
- **Smart Recommendations**: Personalized parking suggestions
- **Zone Management**: Multi-zone capacity tracking
- **Traffic Integration**: Coordination with city traffic systems
- **Revenue Optimization**: Maximizing municipal parking revenue
- **Mobile-First**: Driver-friendly mobile applications

## 🏗️ Architecture

```mermaid
graph TB
    A[IoT Sensors] --> B[Data Collection]
    B --> C[AI Prediction Engine]
    C --> D[Dynamic Pricing]
    D --> E[Optimization Layer]
    E --> F[User Applications]
    
    G[Traffic Cameras] --> B
    H[Weather Data] --> C
    I[Events Calendar] --> C
    
    J[Municipal Dashboard] --> E
    K[Mobile App] --> F
    
    L[Payment System] --> F
    
    style A fill:#3b82f6
    style C fill:#8b5cf6
    style E fill:#22c55e
    style F fill:#f59e0b
```

## 🚀 Quick Start

### Backend Setup

```bash
cd code/backend
pip install -r requirements.txt
python main.py
```

The API will be available at `http://localhost:8004`

### Frontend Setup

```bash
cd code/frontend
npm install
npm run dev
```

The application will be available at `http://localhost:3004`

## 📊 Performance Metrics

| Metric | Value |
|--------|-------|
| Prediction Accuracy | 89.3% |
| Time-to-Park Reduction | 35% |
| Congestion Reduction | 28% |
| Utilization Increase | 22% |
| User Satisfaction | 87% |

## 🔧 API Endpoints

- `GET /` - System status
- `GET /health` - Health check
- `GET /zones` - List all parking zones
- `GET /zones/{zone_id}` - Get zone details
- `GET /predict/{zone_id}` - Get occupancy predictions
- `POST /event` - Log parking event
- `GET /recommendations` - Get smart recommendations
- `GET /metrics` - System performance metrics

## 🏙️ Use Cases

- **Municipal Parking**: City-wide parking management
- **Private Garages**: Commercial parking optimization
- **Shopping Centers**: Retail parking management
- **Airports**: Large-scale parking operations
- **Universities**: Campus parking systems

## 🔒 Privacy Features

- **Data Anonymization**: Vehicle identity protection
- **Secure Transmission**: Encrypted data protocols
- **GDPR Compliant**: Data protection regulation adherence
- **Minimal Data Collection**: Only essential information
- **User Control**: Privacy settings for drivers

## 📈 City Impact

- **Congestion**: 28% reduction in parking-related traffic
- **Emissions**: Lower carbon footprint from reduced circling
- **Revenue**: Improved municipal parking income
- **Efficiency**: 22% better space utilization
- **Satisfaction**: Enhanced driver experience

## 📚 Documentation

Detailed academic abstract available in [docs/Abstract.md](docs/Abstract.md)

## 🤝 Contributing

Contributions welcome! Please review our guidelines before submitting.

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- Smart city initiatives
- Open parking data projects
- Urban mobility research community

---

Making cities smarter, one parking space at a time

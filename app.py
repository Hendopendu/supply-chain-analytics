from flask import Flask, jsonify
from flask_cors import CORS
import traceback

app = Flask(__name__)
CORS(app)

print("Flask app created successfully")

@app.route('/api/health', methods=['GET'])
def health():
    try:
        return jsonify({
            'status': 'healthy',
            'message': 'Server is running'
        })
    except Exception as e:
        print(f"Error in health: {e}")
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

@app.route('/api/dashboard', methods=['GET'])
def dashboard():
    try:
        print("Dashboard endpoint called")
        
        data = {
            'status': 'success',
            'inventory': {
                'metrics': {
                    'avg_turnover': 4.52,
                    'max_turnover': 5.8,
                    'min_turnover': 3.2,
                    'std_turnover': 0.48,
                    'avg_stock_level': 3500,
                    'total_holding_cost': 120456.89,
                    'total_shortage_cost': 15234.56,
                    'eoq_suggestion': 1245.67
                },
                'forecast': {
                    'forecast_values': [4.8, 5.1, 5.3, 5.5, 5.7, 6.0],
                    'trend': 0.045,
                    'r_squared': 0.92
                },
                'abc': [
                    {'date': '2024-01-31', 'inventory_value': 5000, 'cumulative_pct': 45.2, 'class': 'A'},
                    {'date': '2024-02-29', 'inventory_value': 3500, 'cumulative_pct': 76.3, 'class': 'B'},
                    {'date': '2024-03-31', 'inventory_value': 2000, 'cumulative_pct': 94.1, 'class': 'C'}
                ]
            },
            'demand': {
                'metrics': {
                    'avg_demand': 1250,
                    'max_demand': 1500,
                    'min_demand': 950,
                    'demand_std': 150.5,
                    'mae': 45.3,
                    'rmse': 62.4,
                    'mape': 5.8,
                    'forecast_accuracy': 94.2
                },
                'forecast': {
                    'historical_forecast': [1200, 1220, 1240, 1250, 1260, 1270],
                    'future_forecast': [1300, 1320, 1350, 1380, 1420, 1450, 1480, 1520]
                },
                'distribution': {
                    'mean_demand': 1250,
                    'std_demand': 150,
                    'skewness': 0.15,
                    'kurtosis': -0.45,
                    'safety_stock_levels': {
                        '90%': 1256,
                        '95%': 1342,
                        '99%': 1523
                    }
                }
            },
            'suppliers': {
                'metrics': {
                    'avg_on_time': 90.3,
                    'avg_quality': 92.3,
                    'avg_cost_efficiency': 88.5,
                    'avg_lead_time': 15.2,
                    'total_orders': 2150,
                    'avg_defect_rate': 1.2
                },
                'scorecard': [
                    {
                        'supplier_id': 'SUP_001',
                        'supplier_name': 'Supplier A',
                        'score': 92.3,
                        'rating': 'Excellent',
                        'on_time_delivery': 94.0,
                        'quality_score': 96.0
                    },
                    {
                        'supplier_id': 'SUP_002',
                        'supplier_name': 'Supplier B',
                        'score': 87.1,
                        'rating': 'Good',
                        'on_time_delivery': 87.0,
                        'quality_score': 89.0
                    },
                    {
                        'supplier_id': 'SUP_003',
                        'supplier_name': 'Supplier C',
                        'score': 91.2,
                        'rating': 'Excellent',
                        'on_time_delivery': 91.0,
                        'quality_score': 93.0
                    },
                    {
                        'supplier_id': 'SUP_004',
                        'supplier_name': 'Supplier D',
                        'score': 89.0,
                        'rating': 'Good',
                        'on_time_delivery': 89.0,
                        'quality_score': 91.0
                    }
                ],
                'risk_analysis': [
                    {
                        'supplier_id': 'SUP_002',
                        'supplier_name': 'Supplier B',
                        'risk_score': 18.5
                    }
                ]
            }
        }
        
        print("Dashboard data created successfully")
        return jsonify(data)
        
    except Exception as e:
        print(f"Error in dashboard: {e}")
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

@app.route('/api/inventory', methods=['GET'])
def inventory():
    try:
        return jsonify({
            'status': 'success',
            'avg_turnover': 4.52,
            'eoq_suggestion': 1245.67
        })
    except Exception as e:
        print(f"Error in inventory: {e}")
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

@app.route('/api/demand', methods=['GET'])
def demand():
    try:
        return jsonify({
            'status': 'success',
            'forecast_accuracy': 94.2,
            'safety_stock': 1256
        })
    except Exception as e:
        print(f"Error in demand: {e}")
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

@app.route('/api/suppliers', methods=['GET'])
def suppliers():
    try:
        return jsonify({
            'status': 'success',
            'avg_quality': 92.3,
            'avg_on_time': 90.3
        })
    except Exception as e:
        print(f"Error in suppliers: {e}")
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    print("\n" + "="*60)
    print("Starting Supply Chain Analytics Backend")
    print("="*60)
    print("Server running on: http://localhost:5000")
    print("Available endpoints:")
    print("  - /api/health")
    print("  - /api/dashboard")
    print("  - /api/inventory")
    print("  - /api/demand")
    print("  - /api/suppliers")
    print("="*60 + "\n")
    
    try:
        app.run(debug=False, host='127.0.0.1', port=5000, use_reloader=False)
    except Exception as e:
        print(f"Error starting server: {e}")
        traceback.print_exc()
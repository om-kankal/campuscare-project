from flask import Flask, render_template, request, jsonify
import mysql.connector
from werkzeug.security import generate_password_hash, check_password_hash
from flask_cors import CORS

app = Flask(__name__, template_folder='templates', static_folder='static')
CORS(app)

DB_CONFIG = {
    'host': 'localhost',
    'user': 'root',
    'password': 'mysqlpasswordthisis',   
    'database': 'campuscare'
}

def get_db_connection():
    return mysql.connector.connect(**DB_CONFIG)

# ====================== EXISTING ROUTES ======================
@app.route('/')
def login_page():
    return render_template('login-registration.html')

@app.route('/api/register', methods=['POST'])
def register():
    data = request.get_json()
    name = data.get('name')
    email = data.get('email')
    password = data.get('password')
    roll_number = data.get('roll_number')
    branch = data.get('branch')
    year = data.get('year')

    hashed = generate_password_hash(password)
    conn = get_db_connection()
    cursor = conn.cursor()
    try:
        cursor.execute("""
            INSERT INTO users (name, email, password, roll_number, branch, year)
            VALUES (%s, %s, %s, %s, %s, %s)
        """, (name, email, hashed, roll_number, branch, year))
        conn.commit()
        return jsonify({'success': True, 'message': 'Registration successful!'})
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 400
    finally:
        cursor.close()
        conn.close()

@app.route('/api/login', methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM users WHERE email = %s", (email,))
    user = cursor.fetchone()
    cursor.close()
    conn.close()

    if user and check_password_hash(user['password'], password):
        user.pop('password')
        return jsonify({'success': True, 'user': user})
    return jsonify({'success': False, 'message': 'Invalid credentials'}), 401

# ====================== NEW: UPDATE PROFILE ======================
@app.route('/api/update-profile', methods=['POST'])
def update_profile():
    data = request.get_json()
    user_id = data.get('id')
    name = data.get('name')
    roll_number = data.get('roll_number')
    branch = data.get('branch')
    year = data.get('year')

    conn = get_db_connection()
    cursor = conn.cursor()
    try:
        cursor.execute("""
            UPDATE users 
            SET name = %s, roll_number = %s, branch = %s, year = %s
            WHERE id = %s
        """, (name, roll_number, branch, year, user_id))
        conn.commit()
        return jsonify({'success': True, 'message': 'Profile updated successfully!'})
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 400
    finally:
        cursor.close()
        conn.close()

if __name__ == '__main__':
    app.run(debug=True, port=5000)
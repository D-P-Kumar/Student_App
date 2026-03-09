from db_connection import create_connection

def fetch_all_students():
    connection = create_connection()
    if connection:
        try:
            cursor = connection.cursor(dictionary=True)
            cursor.execute("SELECT * FROM students ORDER BY created_at DESC")
            records = cursor.fetchall()
            if records:
                print(f"{'ID':<5} | {'Name':<25} | {'Email':<30} | {'Phone':<15} | {'Course'}")
                print("-" * 100)
                for row in records:
                    print(f"{row['id']:<5} | {row['name']:<25} | {row['email']:<30} | {row['phone']:<15} | {row['course']}")
            else:
                print("No students found.")
        except Exception as e:
            print(f"Failed to fetch students: {e}")
        finally:
            cursor.close()
            connection.close()

if __name__ == "__main__":
    fetch_all_students()

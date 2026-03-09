import sys
from db_connection import create_connection

def insert_student(name, email, phone, course):
    connection = create_connection()
    if connection:
        try:
            cursor = connection.cursor()
            sql_query = """
            INSERT INTO students (name, email, phone, course)
            VALUES (%s, %s, %s, %s)
            """
            values = (name, email, phone, course)
            cursor.execute(sql_query, values)
            connection.commit()
            print(f"Student '{name}' registered successfully.")
        except Exception as e:
            print(f"Failed to insert student: {e}")
        finally:
            cursor.close()
            connection.close()

if __name__ == "__main__":
    if len(sys.argv) == 5:
        insert_student(sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4])
    else:
        print("Usage: python insert_student.py <name> <email> <phone> <course>")

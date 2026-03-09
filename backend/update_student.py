import sys
from db_connection import create_connection

def update_student(student_id, name, email, phone, course):
    connection = create_connection()
    if connection:
        try:
            cursor = connection.cursor()
            sql_query = """
            UPDATE students
            SET name=%s, email=%s, phone=%s, course=%s
            WHERE id=%s
            """
            values = (name, email, phone, course, student_id)
            cursor.execute(sql_query, values)
            connection.commit()
            if cursor.rowcount > 0:
                print(f"Student ID {student_id} updated successfully.")
            else:
                print(f"Student ID {student_id} not found.")
        except Exception as e:
            print(f"Failed to update student: {e}")
        finally:
            cursor.close()
            connection.close()

if __name__ == "__main__":
    if len(sys.argv) == 6:
        update_student(sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4], sys.argv[5])
    else:
        print("Usage: python update_student.py <id> <name> <email> <phone> <course>")

import sys
from db_connection import create_connection

def delete_student(student_id):
    connection = create_connection()
    if connection:
        try:
            cursor = connection.cursor()
            sql_query = "DELETE FROM students WHERE id=%s"
            cursor.execute(sql_query, (student_id,))
            connection.commit()
            if cursor.rowcount > 0:
                print(f"Student ID {student_id} deleted successfully.")
            else:
                print(f"Student ID {student_id} not found.")
        except Exception as e:
            print(f"Failed to delete student: {e}")
        finally:
            cursor.close()
            connection.close()

if __name__ == "__main__":
    if len(sys.argv) == 2:
        delete_student(sys.argv[1])
    else:
        print("Usage: python delete_student.py <id>")

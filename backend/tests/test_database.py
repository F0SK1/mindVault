from database import engine


def test_database_connects_to_mindvault():
    with engine.connect() as connection:
        database_name = connection.exec_driver_sql(
            "SELECT current_database()"
        ).scalar_one()

    assert database_name == "mindvault"


def test_database_uses_postgresql_dialect():
    assert engine.dialect.name == "postgresql"

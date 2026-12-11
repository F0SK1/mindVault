from models import Note
from sqlmodel import select


def test_note_table_has_expected_name_and_columns():
    assert Note.__tablename__ == "note"
    assert set(Note.__table__.columns.keys()) == {
        "id",
        "title",
        "content",
        "tag",
    }


def test_note_defaults_to_general_tag():
    note = Note(title="Hola", content="Món")

    assert note.tag == "general"


def test_note_can_be_saved_and_loaded(session):
    note = Note(title="Hola", content="Món", tag="test")
    session.add(note)
    session.commit()
    session.refresh(note)

    assert note.id is not None
    saved_notes = session.exec(select(Note)).all()
    assert len(saved_notes) == 1
    assert saved_notes[0].title == "Hola"

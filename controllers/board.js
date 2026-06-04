const db = require('../db');

// Board type list
exports.typeview = (req, res) => {
    db.query('SELECT * FROM boardtype', (err, rows) => {
        if (err) throw err;
        res.render('boardtype', { rows: rows });
    });
};

// Board type create form
exports.typecreate = (req, res) => {
    res.render('boardtypeCU');
};

// Board type create process
exports.typecreate_process = (req, res) => {
    const { title, description, write_YN, re_YN, numPerPage } = req.body;
    db.query('INSERT INTO boardtype (title, description, write_YN, re_YN, numPerPage) VALUES (?, ?, ?, ?, ?)',
        [title, description, write_YN, re_YN, numPerPage],
        (err) => {
            if (err) throw err;
            res.redirect('/board/type/view');
        }
    );
};

// Board type update form
exports.typeupdate = (req, res) => {
    const typeId = req.params.typeId;
    db.query('SELECT * FROM boardtype WHERE type_id = ?', [typeId], (err, rows) => {
        if (err) throw err;
        res.render('boardtypeCU', { row: rows[0] });
    });
};

// Board type update process
exports.typeupdate_process = (req, res) => {
    const { type_id, title, description, write_YN, re_YN, numPerPage } = req.body;
    db.query('UPDATE boardtype SET title=?, description=?, write_YN=?, re_YN=?, numPerPage=? WHERE type_id=?',
        [title, description, write_YN, re_YN, numPerPage, type_id],
        (err) => {
            if (err) throw err;
            res.redirect('/board/type/view');
        }
    );
};

// Board type delete
exports.typedelete_process = (req, res) => {
    const typeId = req.params.typeId;
    db.query('DELETE FROM boardtype WHERE type_id = ?', [typeId], (err) => {
        if (err) throw err;
        res.redirect('/board/type/view');
    });
};
// Board view
exports.view = (req, res) => {
    const typeId = req.params.typeId;
    const pNum = req.params.pNum;
    db.query('SELECT * FROM board WHERE type_id = ? ORDER BY board_id DESC', [typeId], (err, rows) => {
        if (err) throw err;
        res.render('board', { rows: rows, typeId: typeId, pNum: pNum });
    });
};

// Board create form
exports.create = (req, res) => {
    const typeId = req.params.typeId;
    res.render('boardCRU', { row: null, typeId: typeId, pNum: 1 });
};

// Board create process
exports.create_process = (req, res) => {
    const { type_id, loginid, password, title, content } = req.body;
    const date = new Date().toISOString().slice(0, 10);
    db.query('INSERT INTO board (type_id, loginid, password, title, date, content) VALUES (?, ?, ?, ?, ?, ?)',
        [type_id, loginid, password, title, date, content],
        (err) => {
            if (err) throw err;
            res.redirect('/board/view/' + type_id + '/1');
        }
    );
};

// Board detail
exports.detail = (req, res) => {
    const boardId = req.params.boardId;
    const pNum = req.params.pNum;
    db.query('SELECT * FROM board WHERE board_id = ?', [boardId], (err, rows) => {
        if (err) throw err;
        res.render('boardCRU', { row: rows[0], typeId: rows[0].type_id, pNum: pNum });
    });
};

// Board update form
exports.update = (req, res) => {
    const boardId = req.params.boardId;
    const pNum = req.params.pNum;
    db.query('SELECT * FROM board WHERE board_id = ?', [boardId], (err, rows) => {
        if (err) throw err;
        res.render('boardCRU', { row: rows[0], typeId: rows[0].type_id, pNum: pNum });
    });
};

// Board update process
exports.update_process = (req, res) => {
    const { board_id, type_id, loginid, password, title, content, pNum } = req.body;
    db.query('UPDATE board SET loginid=?, password=?, title=?, content=? WHERE board_id=?',
        [loginid, password, title, content, board_id],
        (err) => {
            if (err) throw err;
            res.redirect('/board/view/' + type_id + '/' + pNum);
        }
    );
};

// Board delete
exports.delete_process = (req, res) => {
    const boardId = req.params.boardId;
    const typeId = req.params.typeId;
    const pNum = req.params.pNum;
    db.query('DELETE FROM board WHERE board_id = ?', [boardId], (err) => {
        if (err) throw err;
        res.redirect('/board/view/' + typeId + '/' + pNum);
    });
};
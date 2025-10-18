$(document).ready(function() {

    let editingRow = null;

    function resetForm() {
        $("#book-title").val("");
        $("#book-author").val("");
        $("#book-year").val(""); 
        $("#book-genre").val("Fiksi"); 

        $("#form-title").text("Tambah Buku Baru");
        $("#book-form button[type='submit']").text("Tambah Buku");

        $("#cancel-edit").hide();

        editingRow = null;
    }


    $("#book-form").submit(function(event) {

        event.preventDefault();

        let title = $("#book-title").val();
        let author = $("#book-author").val();
        let year = $("#book-year").val();   
        let genre = $("#book-genre").val(); 

        if (editingRow === null) {

            let newRow = `
                <tr>
                    <td>${title}</td>
                    <td>${author}</td>
                    <td>${year}</td>
                    <td>${genre}</td>
                    <td>
                        <a href="#" class="action-btn edit-btn">Edit</a>
                        <a href="#" class="action-btn delete-btn">Hapus</a>
                    </td>
                </tr>
            `;

            $("#book-list tbody").append(newRow);

        } else {

            $(editingRow).find("td:eq(0)").text(title);
            $(editingRow).find("td:eq(1)").text(author);
            $(editingRow).find("td:eq(2)").text(year);
            $(editingRow).find("td:eq(3)").text(genre);
        }

        resetForm();
    });


    $("#book-list tbody").on("click", ".delete-btn", function(event) {
        event.preventDefault(); 
        $(this).closest("tr").remove();
    });

    $("#book-list tbody").on("click", ".edit-btn", function(event) {
        event.preventDefault();

        editingRow = $(this).closest("tr");

        let title = $(editingRow).find("td:eq(0)").text();
        let author = $(editingRow).find("td:eq(1)").text();
        let year = $(editingRow).find("td:eq(2)").text();
        let genre = $(editingRow).find("td:eq(3)").text();

        $("#book-title").val(title);
        $("#book-author").val(author);
        $("#book-year").val(year);
        $("#book-genre").val(genre);

        $("#form-title").text("Edit Buku");
        $("#book-form button[type='submit']").text("Update Buku");
        $("#cancel-edit").show(); 
    });


    $("#cancel-edit").click(function() {
        resetForm();
    });

});
$(document).on('click','.addTodobtn', function(){

  let inputValue = $("#todo-input").val().trim();  
  if(inputValue){
    $('#todo-list').append(`<li>
            ${inputValue}
          <i class="fa fa-times" aria-hidden="true"></i>
      </li>`);
      $('#todo-input').val('');
    }

});
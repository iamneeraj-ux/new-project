$(function() {
  const $input = $('#todo-input');
  const $list = $('#todo-list');

  // Add task
  $('#add-btn').on('click', function() {
    const text = $input.val().trim();
    if (!text) return;
    const $li = $(
      `<li>
         ${text}
         <span class="remove-btn">🗑️</span>
       </li>`
    );
    $list.append($li);
    $input.val('');
  });

  // Add on Enter
  $input.on('keypress', function(e) {
    if (e.which === 13) $('#add-btn').click();
  });

  // Toggle done
  $list.on('click', 'li', function(e) {
    if ($(e.target).hasClass('remove-btn')) return;
    $(this).toggleClass('done');
  });

  // Remove task
  $list.on('click', '.remove-btn', function() {
    $(this).closest('li').fadeOut(300, function() {
      $(this).remove();
    });
  });
});

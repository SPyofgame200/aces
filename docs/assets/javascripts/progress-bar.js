$(document).ready(function(){
  
    var mc = {
      '0-19'     : 'red',
      '20-59'    : 'orange',
      '60-100'   : 'green'
    };
    
    $('meter').each(function(index){
      
      var th = $(this);
      var dc = parseInt(th.attr('data-color'),10);
        $.each(mc, function(name, value){
          
          
          var first = parseInt(name.split('-')[0],10);
          var second = parseInt(name.split('-')[1],10);
          
          if(first <= dc && dc <= second){
            th.addClass(value);
          }
      
        });
      
    });
  });
const socket = io();
let timeInterval, timeCountup, playerName

function submitAnswer(playerIndex, timeCountup, playerAns) {
  $('#playerAnsText').val('')
  socket.emit('playerAnswer', { playerIndex: playerIndex, playerTime: timeCountup, playerAns: playerAns })
  $('#ansAnswered').text('Đáp án ghi nhận: ' + playerAns)
  $('#timeTimed').text('Thời gian trả lời: ' + (timeCountup / 1000).toFixed(2) + 's')
}

socket.on('startTimePlayer', (time) => {
  $('#ansAnswered,#timeTimed').text('')
  $('#playerAnsText').val('')
  $('#playerAns,#playerAnsText').prop('disabled', false)
  let newTime = time * 1000
  timeCountup = 0
  $('#time').text(timeCountup)
  timeInterval = setInterval(() => {
    timeCountup += 10
    $('#time').text((timeCountup / 1000).toFixed(2))
    if (timeCountup == newTime) {
      clearInterval(timeInterval)
      $('#playerAnsText').val('')
      $('#playerAns,#playerAnsText').prop('disabled', true)
    }
  }, 10)
})

socket.on('resetTimePlayer', () => {
  clearInterval(timeInterval)
  $('#playerAnsText').val('')
  $('#playerAns,#playerAnsText').prop('disabled', true)
  timeCountup = 0
  $('#time').text((timeCountup / 1000).toFixed(2))
})
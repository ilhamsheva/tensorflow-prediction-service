class Handler {
  constructor(modelService) {
    this.modelService = modelService;

    this.getPredictResult = this.getPredictResult.bind(this);
  }

  async getPredictResult(request, h) {
    const photo = request.payload;
    const predict = await this.modelService.predictImage(photo.file);
    const { diseaseLabel, confidenceScore } = predict;

    return h.response({
      status: 'success',
      data: {
        disease: diseaseLabel,
        confidenceScore,
      },
    });
  }
}

module.exports = Handler;
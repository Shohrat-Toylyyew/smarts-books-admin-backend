import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  ParseUUIDPipe,
  Query,
  UseGuards
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
  ApiUnauthorizedResponse
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../guards/jwt-auth.guard.js';
import { UsersService } from './users.service.js';
import { GetUsersQueryDto } from './dto/get-users-query.dto.js';
import { UpdateUserStatusDto } from './dto/update-user-status.dto.js';
import { GetAllUsersResponse } from './entities/get-all-users.response.js';
import { GetUserByIdResponse } from './entities/get-user-by-id.response.js';
import { UpdateUserStatusResponse } from './entities/update-user-status.response.js';

@ApiTags('Users')
@ApiBearerAuth('access-token')
@ApiUnauthorizedResponse({
  description: 'Missing, invalid or expired JWT token'
})
@UseGuards(JwtAuthGuard)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('get-all-users')
  @ApiOperation({
    summary: 'List users with pagination, search and status filter'
  })
  @ApiOkResponse({
    type: GetAllUsersResponse,
    description: 'Successfully fetched all users'
  })
  @ApiBadRequestResponse({ description: 'Invalid query parameters' })
  findAll(@Query() query: GetUsersQueryDto): Promise<GetAllUsersResponse> {
    return this.usersService.findAll(query);
  }

  @Get('get-user-by-id/:id')
  @ApiOperation({ summary: 'Fetch a user by UUID' })
  @ApiParam({ name: 'id', type: String, format: 'uuid' })
  @ApiOkResponse({
    type: GetUserByIdResponse,
    description: 'Successfully fetched user'
  })
  @ApiBadRequestResponse({ description: 'Invalid user UUID' })
  @ApiNotFoundResponse({ description: 'User not found' })
  findOne(
    @Param('id', new ParseUUIDPipe()) id: string
  ): Promise<GetUserByIdResponse> {
    return this.usersService.findOne(id);
  }

  @Patch('update-user-status/:id')
  @ApiOperation({ summary: 'Update user status (ACCEPTED or BLOCKED)' })
  @ApiParam({ name: 'id', type: String, format: 'uuid' })
  @ApiOkResponse({
    type: UpdateUserStatusResponse,
    description: 'Successfully updated user status'
  })
  @ApiBadRequestResponse({
    description: 'Invalid user UUID or payload validation failed'
  })
  @ApiNotFoundResponse({ description: 'User not found' })
  updateUserStatus(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() dto: UpdateUserStatusDto
  ): Promise<UpdateUserStatusResponse> {
    return this.usersService.updateStatus(id, dto);
  }
}
